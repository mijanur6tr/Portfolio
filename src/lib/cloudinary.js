import { v2 as cloudinary } from 'cloudinary';

function getCloudinaryConfig() {
  const cloud_name = (
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
    process.env.CLOUDINARY_CLOUD_NAME ||
    ''
  ).trim();
  const api_key = (process.env.CLOUDINARY_API_KEY || '').trim();
  const api_secret = (process.env.CLOUDINARY_API_SECRET || '').trim();

  return { cloud_name, api_key, api_secret, secure: true };
}

cloudinary.config(getCloudinaryConfig());

export async function uploadImageToCloudinary(fileBuffer, folder = 'portfolio') {
  const config = getCloudinaryConfig();

  if (!config.cloud_name || !config.api_key || !config.api_secret) {
    throw new Error('Cloudinary credentials are not configured in environment variables.');
  }

  cloudinary.config(config);

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto',
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    uploadStream.end(fileBuffer);
  });
}

export default cloudinary;
