import fs from 'fs/promises';

export const storageService = {
  async removeFile(filePath) {
    try {
      if (filePath) await fs.unlink(filePath);
    } catch {
      // Ignored
    }
  },
};