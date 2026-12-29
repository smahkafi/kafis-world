const cloudinary = require("../../../config/cloudinary");

// Upload Buffer to Cloudinary
const uploadBufferToCloudinary = (fileBuffer, folder) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(result);
      }
    );

    uploadStream.end(fileBuffer);
  });
};

// Extract Cloudinary Public ID
const getPublicIdFromCloudinaryUrl = (url) => {
  if (!url || typeof url !== "string") return null;

  const uploadIndex = url.indexOf("/upload/");

  if (uploadIndex === -1) return null;

  const afterUpload = url.slice(
    uploadIndex + "/upload/".length
  );

  const withoutVersion = afterUpload.replace(/^v\d+\//, "");

  const withoutExtension = withoutVersion.replace(/\.[^/.]+$/, "");

  return withoutExtension || null;
};

// Delete Cloudinary File
const deleteCloudinaryFile = async (fileUrl) => {
  const publicId = getPublicIdFromCloudinaryUrl(fileUrl);

  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
  });
};

module.exports = {
  uploadBufferToCloudinary,
  getPublicIdFromCloudinaryUrl,
  deleteCloudinaryFile,
};