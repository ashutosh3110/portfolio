# AWS S3 Bucket Setup Guide for Portfolio Project

This guide will help you set up AWS S3 bucket integration for image handling in your portfolio project.

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
npm install aws-sdk
```

### 2. Create Environment Variables
Create a `.env` file in your project root:
```env
REACT_APP_AWS_ACCESS_KEY_ID=your_access_key_here
REACT_APP_AWS_SECRET_ACCESS_KEY=your_secret_key_here
REACT_APP_AWS_REGION=us-east-1
REACT_APP_S3_BUCKET_NAME=your-bucket-name-here
```

## 📋 AWS Setup Steps

### Step 1: Create S3 Bucket
1. Go to AWS Console → S3
2. Click "Create bucket"
3. Enter bucket name (e.g., `my-portfolio-images`)
4. Choose region (e.g., `us-east-1`)
5. Keep default settings for now
6. Click "Create bucket"

### Step 2: Configure CORS
1. Select your bucket
2. Go to "Permissions" tab
3. Scroll down to "Cross-origin resource sharing (CORS)"
4. Click "Edit" and paste this configuration:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "POST", "PUT", "DELETE"],
    "AllowedOrigins": ["*"],
    "ExposeHeaders": ["ETag"]
  }
]
```

### Step 3: Create IAM User
1. Go to AWS Console → IAM
2. Click "Users" → "Create user"
3. Enter username (e.g., `portfolio-s3-user`)
4. Select "Programmatic access"
5. Click "Next"

### Step 4: Attach S3 Policy
1. Click "Attach existing policies directly"
2. Search for "S3" and select "AmazonS3FullAccess"
3. Click "Next" → "Create user"
4. **Important**: Copy the Access Key ID and Secret Access Key

### Step 5: Update Environment Variables
Replace the placeholder values in your `.env` file with the actual credentials.

## 🔧 Usage in Your Project

### Basic Upload
```javascript
import { uploadImageToS3 } from './utils/s3Config';

const handleUpload = async (file) => {
  try {
    const result = await uploadImageToS3(file, 'portfolio-images');
    console.log('Uploaded:', result.url);
  } catch (error) {
    console.error('Upload failed:', error);
  }
};
```

### Display Images
```javascript
import { getS3ImageUrl } from './utils/s3Config';

const imageUrl = getS3ImageUrl('portfolio-images/image.jpg');
// Returns: https://your-bucket.s3.us-east-1.amazonaws.com/portfolio-images/image.jpg
```

### Delete Images
```javascript
import { deleteImageFromS3 } from './utils/s3Config';

const handleDelete = async (imageKey) => {
  try {
    await deleteImageFromS3(imageKey);
    console.log('Image deleted successfully');
  } catch (error) {
    console.error('Delete failed:', error);
  }
};
```

## 🛡️ Security Best Practices

### 1. Restrict IAM Permissions
Instead of using `AmazonS3FullAccess`, create a custom policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::your-bucket-name",
        "arn:aws:s3:::your-bucket-name/*"
      ]
    }
  ]
}
```

### 2. Bucket Policy
Add this bucket policy for additional security:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

### 3. Environment Variables Security
- Never commit `.env` files to version control
- Use different credentials for development and production
- Rotate access keys regularly

## 🚨 Troubleshooting

### Common Issues:

1. **CORS Error**: Make sure CORS is properly configured
2. **Access Denied**: Check IAM permissions and bucket policy
3. **Invalid Credentials**: Verify environment variables are correct
4. **Bucket Not Found**: Ensure bucket name and region are correct

### Debug Steps:
1. Check browser console for errors
2. Verify AWS credentials are working
3. Test bucket access in AWS Console
4. Check CORS configuration

## 📱 Integration with Next.js

For Next.js projects, use server-side API routes:

```javascript
// pages/api/upload-image.js
import { uploadImageToS3 } from '../../utils/s3Config';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const result = await uploadImageToS3(req.body.file);
    res.status(200).json({ imageUrl: result.url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

## 🎯 Next Steps

1. Test the upload functionality
2. Implement image optimization
3. Add CloudFront CDN for better performance
4. Set up image resizing with AWS Lambda
5. Implement backup and versioning

## 📞 Support

If you encounter issues:
1. Check AWS documentation
2. Verify all configuration steps
3. Test with AWS CLI first
4. Review IAM permissions carefully

---

**Note**: This setup is for development purposes. For production, implement additional security measures and use proper environment management.
