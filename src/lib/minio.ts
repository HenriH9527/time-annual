import * as Minio from 'minio';
import { v4 as uuidv4 } from 'uuid';

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || 'localhost',
  port: parseInt(process.env.MINIO_PORT || '9000', 10),
  useSSL: process.env.MINIO_USE_SSL === 'true',
  accessKey: process.env.MINIO_ACCESS_KEY || 'admin',
  secretKey: process.env.MINIO_SECRET_KEY || 'password',
});

const defaultBucket = process.env.MINIO_BUCKET_NAME || 'time-annual-assets';

export { minioClient, defaultBucket };

/**
 * Uploads a file to MinIO and returns public URL
 */
export async function uploadFile(
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string,
  bucketName: string = defaultBucket,
  folder?: string
): Promise<string> {
  const extension = fileName.split('.').pop() || '';
  const uuidName = `${uuidv4()}.${extension}`;
  const objectName = folder ? `${folder}/${uuidName}` : uuidName;

  await minioClient.putObject(bucketName, objectName, fileBuffer, fileBuffer.length, {
    'Content-Type': mimeType,
  });

  // Calculate the URL assuming it's public.
  const protocol = process.env.MINIO_USE_SSL === 'true' ? 'https' : 'http';
  const url = `${protocol}://${process.env.MINIO_ENDPOINT}:${process.env.MINIO_PORT}/${bucketName}/${objectName}`;
  return url;
}
