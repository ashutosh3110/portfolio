// AWS S3 Configuration and Image Upload Utility
// This file provides S3 bucket integration for image handling

// Note: You'll need to install: npm install aws-sdk multer multer-s3

import AWS from 'aws-sdk';

// Configure AWS S3
const s3 = new AWS.S3({
  accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.REACT_APP_AWS_SECRET_ACCESS_KEY,
  region: process.env.REACT_APP_AWS_REGION || 'us-east-1'
});

// S3 Bucket Configuration
const S3_BUCKET_NAME = process.env.REACT_APP_S3_BUCKET_NAME;
const S3_BUCKET_REGION = process.env.REACT_APP_AWS_REGION || 'us-east-1';

// Image Upload Function
export const uploadImageToS3 = async (file, folder = 'portfolio-images') => {
  if (!file) {
    throw new Error('No file provided');
  }

  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.');
  }

  // Validate file size (5MB limit)
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    throw new Error('File size too large. Maximum size is 5MB.');
  }

  // Generate unique filename
  const timestamp = Date.now();
  const randomString = Math.random().toString(36).substring(2, 15);
  const fileExtension = file.name.split('.').pop();
  const fileName = `${folder}/${timestamp}-${randomString}.${fileExtension}`;

  const params = {
    Bucket: S3_BUCKET_NAME,
    Key: fileName,
    Body: file,
    ContentType: file.type,
    ACL: 'public-read',
    Metadata: {
      'original-name': file.name,
      'upload-date': new Date().toISOString()
    }
  };

  try {
    const result = await s3.upload(params).promise();
    return {
      url: result.Location,
      key: result.Key,
      bucket: result.Bucket
    };
  } catch (error) {
    console.error('S3 upload error:', error);
    throw new Error('Failed to upload image to S3');
  }
};

// Delete Image from S3
export const deleteImageFromS3 = async (imageKey) => {
  const params = {
    Bucket: S3_BUCKET_NAME,
    Key: imageKey
  };

  try {
    await s3.deleteObject(params).promise();
    return true;
  } catch (error) {
    console.error('S3 delete error:', error);
    throw new Error('Failed to delete image from S3');
  }
};

// Get Image URL from S3
export const getS3ImageUrl = (imageKey) => {
  if (!imageKey) return null;
  
  // If it's already a full URL, return as is
  if (imageKey.startsWith('http')) {
    return imageKey;
  }
  
  return `https://${S3_BUCKET_NAME}.s3.${S3_BUCKET_REGION}.amazonaws.com/${imageKey}`;
};

// List Images from S3
export const listImagesFromS3 = async (folder = 'portfolio-images', maxKeys = 100) => {
  const params = {
    Bucket: S3_BUCKET_NAME,
    Prefix: folder,
    MaxKeys: maxKeys
  };

  try {
    const result = await s3.listObjectsV2(params).promise();
    return result.Contents.map(item => ({
      key: item.Key,
      url: getS3ImageUrl(item.Key),
      size: item.Size,
      lastModified: item.LastModified
    }));
  } catch (error) {
    console.error('S3 list error:', error);
    throw new Error('Failed to list images from S3');
  }
};

// S3 Bucket CORS Configuration (for reference)
export const s3CorsConfig = [
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "POST", "PUT", "DELETE"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": ["ETag"]
  }
];

// Environment Variables Template (.env)
export const envTemplate = `
# AWS S3 Configuration
REACT_APP_AWS_ACCESS_KEY_ID=your_access_key_here
REACT_APP_AWS_SECRET_ACCESS_KEY=your_secret_key_here
REACT_APP_AWS_REGION=us-east-1
REACT_APP_S3_BUCKET_NAME=your-bucket-name-here
`;

export default {
  uploadImageToS3,
  deleteImageFromS3,
  getS3ImageUrl,
  listImagesFromS3,
  s3CorsConfig,
  envTemplate
};
