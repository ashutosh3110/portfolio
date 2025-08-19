# How to Use S3 Bucket Images in Your Projects

This guide shows you practical ways to use AWS S3 bucket images in your React, Next.js, and other projects.

## 🚀 **Quick Start Examples**

### **1. Basic Image Display**
```javascript
import { getS3ImageUrl } from './utils/s3Config';

// Display an image from S3
const imageUrl = getS3ImageUrl('portfolio-images/my-image.jpg');

function MyComponent() {
  return (
    <img 
      src={imageUrl} 
      alt="My S3 Image" 
      className="w-full h-auto"
    />
  );
}
```

### **2. Upload and Display**
```javascript
import { uploadImageToS3 } from './utils/s3Config';

function ImageUploader() {
  const [imageUrl, setImageUrl] = useState('');

  const handleUpload = async (file) => {
    try {
      const result = await uploadImageToS3(file, 'my-project-images');
      setImageUrl(result.url);
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  return (
    <div>
      <input type="file" onChange={(e) => handleUpload(e.target.files[0])} />
      {imageUrl && <img src={imageUrl} alt="Uploaded" />}
    </div>
  );
}
```

## 📱 **Real-World Usage Scenarios**

### **Scenario 1: Portfolio Project Images**
```javascript
// Store project images in S3
const projectImages = {
  project1: getS3ImageUrl('portfolio-images/project1-screenshot.jpg'),
  project2: getS3ImageUrl('portfolio-images/project2-screenshot.jpg'),
  project3: getS3ImageUrl('portfolio-images/project3-screenshot.jpg')
};

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <img src={projectImages[project.id]} alt={project.title} />
      <h3>{project.title}</h3>
    </div>
  );
}
```

### **Scenario 2: User Profile Pictures**
```javascript
// Upload and store user profile pictures
const uploadProfilePicture = async (userId, file) => {
  const result = await uploadImageToS3(file, `users/${userId}/profile`);
  return result.url;
};

// Display user profile picture
const getProfilePicture = (userId) => {
  return getS3ImageUrl(`users/${userId}/profile.jpg`);
};
```

### **Scenario 3: Blog/News Images**
```javascript
// For your NextNews project
const uploadNewsImage = async (articleId, file) => {
  const result = await uploadImageToS3(file, `news/${articleId}`);
  return result.url;
};

// Display news images
const getNewsImage = (articleId) => {
  return getS3ImageUrl(`news/${articleId}/main-image.jpg`);
};
```

### **Scenario 4: E-commerce Product Images**
```javascript
// Upload product images
const uploadProductImage = async (productId, file, imageType) => {
  const result = await uploadImageToS3(file, `products/${productId}/${imageType}`);
  return result.url;
};

// Display product images
const getProductImages = (productId) => {
  return {
    main: getS3ImageUrl(`products/${productId}/main.jpg`),
    thumbnail: getS3ImageUrl(`products/${productId}/thumbnail.jpg`),
    gallery: getS3ImageUrl(`products/${productId}/gallery/`)
  };
};
```

## 🔧 **Advanced Usage Patterns**

### **1. Image Gallery with S3**
```javascript
import { listImagesFromS3 } from './utils/s3Config';

function S3Gallery({ folder }) {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const loadImages = async () => {
      const imageList = await listImagesFromS3(folder);
      setImages(imageList);
    };
    loadImages();
  }, [folder]);

  return (
    <div className="gallery">
      {images.map(image => (
        <img key={image.key} src={image.url} alt="Gallery Image" />
      ))}
    </div>
  );
}
```

### **2. Image Management System**
```javascript
class S3ImageManager {
  constructor(bucketName) {
    this.bucketName = bucketName;
  }

  async uploadImage(file, folder) {
    return await uploadImageToS3(file, folder);
  }

  async deleteImage(imageKey) {
    return await deleteImageFromS3(imageKey);
  }

  getImageUrl(imageKey) {
    return getS3ImageUrl(imageKey);
  }

  async listImages(folder) {
    return await listImagesFromS3(folder);
  }
}

// Usage
const imageManager = new S3ImageManager('my-bucket');
```

### **3. Image Optimization with S3**
```javascript
// Create different sizes for responsive images
const uploadOptimizedImages = async (file, imageId) => {
  const sizes = ['thumbnail', 'medium', 'large'];
  const results = {};

  for (const size of sizes) {
    const optimizedFile = await resizeImage(file, size);
    const result = await uploadImageToS3(optimizedFile, `images/${imageId}/${size}`);
    results[size] = result.url;
  }

  return results;
};
```

## 🎯 **For Your NextNews Project**

### **Fix the Image Display Issue:**
```javascript
// In your NextNews project, replace local image paths with S3 URLs

// Before (causing issues):
const newsImage = '/images/news1.jpg';

// After (using S3):
const newsImage = getS3ImageUrl('news-images/news1.jpg');

// Or upload new images:
const uploadNewsImage = async (file) => {
  const result = await uploadImageToS3(file, 'news-images');
  return result.url; // Store this in your database
};
```

### **Database Integration:**
```javascript
// Store S3 URLs in your database
const saveNewsArticle = async (articleData, imageFile) => {
  // Upload image to S3
  const imageResult = await uploadImageToS3(imageFile, 'news-images');
  
  // Save article with S3 image URL
  const article = {
    ...articleData,
    imageUrl: imageResult.url,
    imageKey: imageResult.key
  };
  
  // Save to database
  await saveToDatabase(article);
};
```

## 🛠 **Integration with Different Frameworks**

### **Next.js API Routes:**
```javascript
// pages/api/upload-image.js
import { uploadImageToS3 } from '../../utils/s3Config';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const result = await uploadImageToS3(req.body.file, req.body.folder);
    res.status(200).json({ imageUrl: result.url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

### **Express.js Backend:**
```javascript
// Express route for image upload
app.post('/api/upload-image', upload.single('image'), async (req, res) => {
  try {
    const result = await uploadImageToS3(req.file, 'uploads');
    res.json({ success: true, imageUrl: result.url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

## 🔒 **Security Best Practices**

### **1. Environment Variables**
```env
# .env
REACT_APP_AWS_ACCESS_KEY_ID=your_key
REACT_APP_AWS_SECRET_ACCESS_KEY=your_secret
REACT_APP_AWS_REGION=ap-south-1
REACT_APP_S3_BUCKET_NAME=your-bucket
```

### **2. IAM Permissions**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject"
      ],
      "Resource": "arn:aws:s3:::your-bucket/*"
    }
  ]
}
```

### **3. CORS Configuration**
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

## 🚨 **Common Issues and Solutions**

### **Issue 1: CORS Error**
**Solution:** Configure CORS in your S3 bucket settings.

### **Issue 2: Access Denied**
**Solution:** Check IAM permissions and bucket policy.

### **Issue 3: Images Not Loading**
**Solution:** Verify the S3 URL format and bucket region.

### **Issue 4: Upload Fails**
**Solution:** Check file size limits and AWS credentials.

## 📊 **Performance Tips**

1. **Use CDN:** Set up CloudFront for faster image delivery
2. **Image Optimization:** Compress images before upload
3. **Lazy Loading:** Implement lazy loading for large galleries
4. **Caching:** Use appropriate cache headers

## 🎉 **Ready to Use!**

Your S3 integration is now complete and ready for:
- ✅ Portfolio project images
- ✅ NextNews project image fixes
- ✅ Any future project image handling
- ✅ Scalable image storage solution

Start uploading and displaying images from your S3 bucket today! 🚀
