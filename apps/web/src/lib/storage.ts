/**
 * S3-compatible storage helper (Cloudflare R2 by default).
 * Used to upload couple photos, gallery images, music MP3, etc.
 */
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';

const endpoint = process.env.S3_ENDPOINT!;
const region = process.env.S3_REGION ?? 'auto';
const bucket = process.env.S3_BUCKET!;
const accessKeyId = process.env.S3_ACCESS_KEY_ID!;
const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY!;
const publicUrl = process.env.NEXT_PUBLIC_S3_PUBLIC_URL!;

const s3 = new S3Client({
  region,
  endpoint,
  credentials: { accessKeyId, secretAccessKey },
  forcePathStyle: false,
});

export interface UploadedFile {
  key: string;
  url: string;
  size: number;
  mimeType: string;
}

export async function uploadFile(
  file: File | Buffer,
  opts: { folder?: string; mimeType?: string; fileName?: string } = {},
): Promise<UploadedFile> {
  const { folder = 'uploads', mimeType = 'application/octet-stream', fileName } = opts;
  const ext = fileName?.split('.').pop() ?? 'bin';
  const key = `${folder}/${randomUUID()}.${ext}`;

  const buffer = file instanceof File ? Buffer.from(await file.arrayBuffer()) : file;

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: buffer,
      ContentType: mimeType,
    }),
  );

  return {
    key,
    url: `${publicUrl}/${key}`,
    size: buffer.byteLength,
    mimeType,
  };
}

export async function deleteFile(key: string): Promise<void> {
  await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}

/**
 * Generate a presigned URL for direct browser upload (large files).
 * (Real impl: use @aws-sdk/s3-request-presigner)
 */
export async function getPresignedUploadUrl(folder = 'uploads'): Promise<{ url: string; key: string }> {
  // Simplified — real impl uses getSignedUrl with PutObjectCommand
  const key = `${folder}/${randomUUID()}`;
  return { url: `${publicUrl}/${key}`, key };
}
