const cloudinary = require('../config/cloudinary');

// Extract public ID from Cloudinary URL
function getPublicIdFromUrl(url) {
  try {
    const parts = url.split('/');
    const folderIndex = parts.findIndex(part => part === 'college_projects');
    if (folderIndex === -1) return null;

    const publicIdWithExtension = parts.slice(folderIndex).join('/');
    const publicId = publicIdWithExtension.substring(0, publicIdWithExtension.lastIndexOf('.'));
    return publicId;
  } catch (error) {
    console.error("Error extracting public ID from URL:", error);
    return null;
  }
}

// Determine resource type based on file extension
function getResourceType(url) {
  const extension = url.split('.').pop().toLowerCase();
  if (['pdf', 'doc', 'docx'].includes(extension)) return 'raw';
  if (['mp4', 'mov', 'avi'].includes(extension)) return 'video';
  return 'image'; // default fallback
}

// Delete files from Cloudinary using correct resource type
async function deleteCloudinaryFiles(fileUrls) {
  for (const file of fileUrls) {
    const url = typeof file === 'string' ? file : file.url;
    const publicId = getPublicIdFromUrl(url);
    const resourceType = getResourceType(url);

    if (!publicId) continue;

    try {
      await cloudinary.uploader.destroy(publicId, {
        resource_type: resourceType,
      });
      console.log(`✅ Deleted: ${publicId} [${resourceType}]`);
    } catch (err) {
      console.error("❌ Error deleting file:", err);
    }
  }
}

module.exports = {
  getPublicIdFromUrl,
  deleteCloudinaryFiles
};
