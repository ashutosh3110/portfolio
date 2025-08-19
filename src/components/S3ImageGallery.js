import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiImage, FiTrash2, FiDownload, FiEye } from 'react-icons/fi';
import { listImagesFromS3, deleteImageFromS3, getS3ImageUrl } from '../utils/s3Config';

const S3ImageGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  // Load images from S3
  const loadImages = async () => {
    try {
      setLoading(true);
      const imageList = await listImagesFromS3('portfolio-images');
      setImages(imageList);
    } catch (error) {
      setError('Failed to load images from S3');
      console.error('Load error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Delete image from S3
  const handleDeleteImage = async (imageKey) => {
    try {
      await deleteImageFromS3(imageKey);
      setImages(images.filter(img => img.key !== imageKey));
    } catch (error) {
      setError('Failed to delete image');
      console.error('Delete error:', error);
    }
  };

  // Download image
  const handleDownload = (imageUrl, fileName) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    loadImages();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          S3 Image Gallery
        </h3>
        <p className="text-gray-600">
          Images stored in your AWS S3 bucket: <code className="bg-gray-100 px-2 py-1 rounded">portfolionewone</code>
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {/* Image Grid */}
      {images.length === 0 ? (
        <div className="text-center py-12">
          <FiImage className="mx-auto text-6xl text-gray-300 mb-4" />
          <h4 className="text-xl font-semibold text-gray-600 mb-2">No Images Found</h4>
          <p className="text-gray-500">
            Upload some images using the demo above to see them here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={image.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden group">
                <img
                  src={image.url}
                  alt={`S3 Image ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                  }}
                />
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => setSelectedImage(image)}
                      className="p-2 bg-white rounded-full text-gray-800 hover:text-black transition-colors"
                      title="View Full Size"
                    >
                      <FiEye size={16} />
                    </button>
                    <button
                      onClick={() => handleDownload(image.url, image.key.split('/').pop())}
                      className="p-2 bg-white rounded-full text-gray-800 hover:text-black transition-colors"
                      title="Download"
                    >
                      <FiDownload size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteImage(image.key)}
                      className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors"
                      title="Delete"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Image Info */}
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2 truncate">
                  {image.key.split('/').pop()}
                </h4>
                <div className="text-sm text-gray-500 space-y-1">
                  <p>Size: {(image.size / 1024 / 1024).toFixed(2)} MB</p>
                  <p>Uploaded: {new Date(image.lastModified).toLocaleDateString()}</p>
                </div>
                <div className="mt-3">
                  <p className="text-xs font-mono text-gray-400 truncate">
                    {image.key}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Refresh Button */}
      <div className="mt-8 text-center">
        <button
          onClick={loadImages}
          className="bg-gradient-to-r from-black to-gray-700 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
        >
          Refresh Gallery
        </button>
      </div>

      {/* Full Size Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage.url}
              alt="Full Size"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
            >
              <FiEye size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default S3ImageGallery;
