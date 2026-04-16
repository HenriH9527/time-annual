import { minioClient, defaultBucket } from '../src/lib/minio';
import dotenv from 'dotenv';

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' });

async function setup() {
  const bucketName = process.env.MINIO_BUCKET_NAME || defaultBucket;

  console.log(`Checking if bucket '${bucketName}' exists...`);
  
  try {
    const exists = await minioClient.bucketExists(bucketName);
    if (!exists) {
        console.log(`Bucket '${bucketName}' does not exist. Creating...`);
        await minioClient.makeBucket(bucketName, 'us-east-1');
        console.log(`Bucket '${bucketName}' created successfully.`);
    } else {
        console.log(`Bucket '${bucketName}' already exists.`);
    }

    // Set bucket policy to public (read-only for everyone)
    const policy = {
      Version: '2012-10-17',
      Statement: [
        {
          Effect: 'Allow',
          Principal: { AWS: ['*'] },
          Action: ['s3:GetBucketLocation', 's3:ListBucket', 's3:ListBucketMultipartUploads'],
          Resource: [`arn:aws:s3:::${bucketName}`],
        },
        {
          Effect: 'Allow',
          Principal: { AWS: ['*'] },
          Action: ['s3:GetObject', 's3:ListMultipartUploadParts', 's3:AbortMultipartUpload'],
          Resource: [`arn:aws:s3:::${bucketName}/*`],
        },
      ],
    };

    console.log(`Setting public policy for bucket '${bucketName}'...`);
    await minioClient.setBucketPolicy(bucketName, JSON.stringify(policy));
    console.log(`Public policy applied to '${bucketName}'.`);
    
  } catch (error) {
    console.error('Error setting up MinIO:', error);
  }
}

setup();
