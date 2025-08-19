import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiImage, FiX, FiCheck } from 'react-icons/fi';
import { uploadImageToS3, deleteImageFromS3 } from '../utils/s3Config';

const ImageUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (file) => {
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setError('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.');
        return;
      }

      // Validate file size (5MB limit)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        setError('File size too large. Maximum size is 5MB.');
        return;
      }

      setSelectedFile(file);
      setError(null);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    handleFileSelect(file);
  };

  const handleDrag = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.type === 'dragenter' || event.type === 'dragover') {
      setDragActive(true);
    } else if (event.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setDragActive(false);

    const file = event.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first.');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const result = await uploadImageToS3(selectedFile, 'portfolio-images');
      setUploadedImage(result);
      setSelectedFile(null);
    } catch (error) {
      setError(error.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!uploadedImage?.key) return;

    try {
      await deleteImageFromS3(uploadedImage.key);
      setUploadedImage(null);
    } catch (error) {
      setError('Failed to delete image. Please try again.');
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setError(null);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          AWS S3 Image Upload Demo
        </h3>
        <p className="text-gray-600">
          Upload images to your S3 bucket for your portfolio projects
        </p>
      </div>

      {/* Upload Area */}
      <div className="mb-6">
        <div
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
            dragActive
              ? 'border-black bg-gray-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <FiUpload className="mx-auto text-4xl text-gray-400 mb-4" />
            <p className="text-lg font-medium text-gray-700 mb-2">
              {dragActive ? 'Drop your image here' : 'Drag & drop an image here'}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              or click to browse files
            </p>
            <p className="text-xs text-gray-400">
              Supports: JPEG, PNG, GIF, WebP (Max: 5MB)
            </p>
          </label>
        </div>
      </div>

      {/* Selected File Preview */}
      {selectedFile && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FiImage className="text-2xl text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-sm text-gray-500">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={handleClear}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <FiX size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Upload Button */}
      {selectedFile && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full bg-gradient-to-r from-black to-gray-700 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <FiUpload size={20} />
                <span>Upload to S3</span>
              </>
            )}
          </button>
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl"
        >
          <p className="text-red-600 text-sm">{error}</p>
        </motion.div>
      )}

      {/* Uploaded Image */}
      {uploadedImage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900">Uploaded Successfully!</h4>
            <button
              onClick={handleDelete}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <FiX size={20} />
            </button>
          </div>
          <div className="space-y-3">
            <img
              src={uploadedImage.url}
              alt="Uploaded"
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FiCheck className="text-green-500" />
              <span>Image uploaded to S3 bucket</span>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs font-mono text-gray-600 break-all">
                {uploadedImage.url}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Setup Instructions */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <h4 className="font-semibold text-blue-900 mb-2">Setup Instructions:</h4>
        <ol className="text-sm text-blue-800 space-y-1">
          <li>1. Install: <code className="bg-blue-100 px-1 rounded">npm install aws-sdk</code></li>
          <li>2. Create AWS S3 bucket and configure CORS</li>
          <li>3. Add environment variables to .env file</li>
          <li>4. Configure IAM permissions for S3 access</li>
        </ol>
      </div>
    </div>
  );
};

export default ImageUpload;
