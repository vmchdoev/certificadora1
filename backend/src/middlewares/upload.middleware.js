
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';

const uploadDirectory = path.resolve('uploads', 'prescriptions');

fs.mkdirSync(uploadDirectory, { recursive: true });

const allowedMimeTypes = [
  'application/pdf',
  'image/jpeg',
  'image/png'
];

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (_req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `${crypto.randomUUID()}${extension}`;

    callback(null, filename);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024
  },
  fileFilter: (_req, file, callback) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(
        new Error('Formato inválido. Envie PDF, JPG ou PNG.')
      );
    }

    callback(null, true);
  }
});

export default upload;
