
import cloudinary from '../utils/cloudinary.js';

export const uploadFile = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No file uploaded'
    });
  }

  const stream = cloudinary.uploader.upload_stream(
    {
      folder: 'dugsiiye_uploads',
      resource_type: 'image'
    },
    (error, result) => {
      if (error) {
        return next(error);
      }

      return res.status(201).json({
        success: true,
        message: 'Profile picture uploaded successfully',
        fileUrl: result.secure_url,
        publicId: result.public_id
      });
    }
  );

  stream.end(req.file.buffer);
};
