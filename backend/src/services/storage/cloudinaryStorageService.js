import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'node:stream';
import path from 'node:path';

import {
  LocalStorageService,
  StorageError,
  StorageFileNotFoundError,
  PathTraversalError,
  MAX_FILE_SIZE,
} from './localStorageService.js';

export class CloudinaryStorageService extends LocalStorageService {
  constructor() {
    super();

    const required = [
      'CLOUDINARY_CLOUD_NAME',
      'CLOUDINARY_API_KEY',
      'CLOUDINARY_API_SECRET',
    ];

    for (const key of required) {
      if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
      }
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
  }

  validateKey(storageKey) {
    if (
      typeof storageKey !== 'string' ||
      !/^civiceye\/complaints\/[a-zA-Z0-9_-]+$/.test(storageKey)
    ) {
      throw new PathTraversalError('Invalid Cloudinary storage key.');
    }

    return storageKey;
  }

  async saveImage({
    buffer,
    originalName,
    mimetype,
    complaintId,
  }) {
    const { mime } = this.validateImage(
      buffer,
      originalName,
      mimetype
    );

    const filename = this.generateSafeFilename(
      originalName,
      complaintId
    );

    const publicId =
      `civiceye/complaints/${path.parse(filename).name}`;

    let result;

    try {
      result = await new Promise((resolve, reject) => {
        const upload = cloudinary.uploader.upload_stream(
          {
            public_id: publicId,
            resource_type: 'image',
            type: 'authenticated',
            overwrite: false,
            allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
          },
          (error, data) => {
            if (error) return reject(error);
            resolve(data);
          }
        );

        upload.on('error', reject);
        upload.end(buffer);
      });
    } catch {
      throw new StorageError(
        'Cloudinary image upload failed.',
        'CLOUDINARY_UPLOAD_ERROR',
        502
      );
    }

    return {
      filename: `${path.parse(filename).name}.${result.format}`,
      originalName: path.basename(originalName).substring(0, 255),
      mimetype: result.format === 'jpg' || result.format === 'jpeg'
        ? 'image/jpeg'
        : `image/${result.format}`,
      size: result.bytes || buffer.length,
      storageType: 'cloudinary',
      storageKey: result.public_id,
      path: result.public_id,
      url: complaintId
        ? `/api/complaints/${complaintId}/image`
        : null,
    };
  }

  async getResource(storageKey) {
    this.validateKey(storageKey);

    try {
      return await cloudinary.api.resource(storageKey, {
        resource_type: 'image',
        type: 'authenticated',
      });
    } catch (error) {
      if (Number(error.http_code || error.error?.http_code) === 404) {
        throw new StorageFileNotFoundError();
      }

      throw new StorageError(
        'Cloudinary resource lookup failed.',
        'CLOUDINARY_LOOKUP_ERROR',
        502
      );
    }
  }

  async getImagePath(storageKey) {
    const resource = await this.getResource(storageKey);

    return {
      absolutePath: null,
      size: resource.bytes,
      filename: `${path.posix.basename(storageKey)}.${resource.format}`,
    };
  }

  async getImageStream(storageKey) {
    const resource = await this.getResource(storageKey);

    const downloadUrl = cloudinary.utils.private_download_url(
      storageKey,
      resource.format,
      {
        resource_type: 'image',
        type: 'authenticated',
        expires_at: Math.floor(Date.now() / 1000) + 120,
      }
    );

    const response = await fetch(downloadUrl, {
      signal: AbortSignal.timeout(30000),
    });

    if (response.status === 404) {
      throw new StorageFileNotFoundError();
    }

    if (!response.ok || !response.body) {
      throw new StorageError(
        'Cloudinary image retrieval failed.',
        'CLOUDINARY_DOWNLOAD_ERROR',
        502
      );
    }

    const chunks = [];
    let size = 0;

    for await (const chunk of response.body) {
      size += chunk.length;

      if (size > MAX_FILE_SIZE) {
        throw new StorageError(
          'Stored image exceeds size limit.',
          'FILE_TOO_LARGE',
          413
        );
      }

      chunks.push(Buffer.from(chunk));
    }

    return {
      stream: Readable.from([Buffer.concat(chunks)]),
      size,
      filename: `${path.posix.basename(storageKey)}.${resource.format}`,
      absolutePath: null,
    };
  }

  async deleteImage(storageKey) {
    if (!storageKey) return false;

    this.validateKey(storageKey);

    const result = await cloudinary.uploader.destroy(
      storageKey,
      {
        resource_type: 'image',
        type: 'authenticated',
        invalidate: true,
      }
    );

    return result.result === 'ok';
  }

  async exists(storageKey) {
    try {
      await this.getResource(storageKey);
      return true;
    } catch (error) {
      if (error instanceof StorageFileNotFoundError) {
        return false;
      }
      throw error;
    }
  }
}

export default CloudinaryStorageService;
