const { Router } = require('express');
const { requireAuth } = require('../middleware/auth');
const axios = require('axios');
const path = require('path');
const fs = require('fs');

const router = Router();

/**
 * ✅ 1️⃣ Cloudinary proxy endpoint (put this first to avoid conflict)
 */
router.get('/proxy/:fileId', requireAuth, async (req, res) => {
  try {
    const { fileId } = req.params;

    // Decode base64 encoded Cloudinary URL
    const fileUrl = Buffer.from(fileId, 'base64').toString('utf-8');

    if (!fileUrl.includes('cloudinary.com')) {
      return res.status(400).json({ error: 'Invalid file URL' });
    }

    // Fetch from Cloudinary
    const response = await axios({
      method: 'GET',
      url: fileUrl,
      responseType: 'stream'
    });

    // Forward file stream to client
    res.set({
      'Content-Type': response.headers['content-type'] || 'application/octet-stream',
      'Content-Disposition': 'inline',
      'Cache-Control': 'public, max-age=3600'
    });

    response.data.pipe(res);
  } catch (error) {
    console.error('❌ File proxy error:', error.message);
    res.status(500).json({ error: 'Failed to fetch file' });
  }
});

/**
 * ✅ 2️⃣ Serve local PDFs from /server/files
 */
router.get('/:filename', async (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, '../../files', filename);

    console.log('📂 Serving file:', filePath); // Debug path

    if (!fs.existsSync(filePath)) {
      console.error('❌ File not found:', filePath);
      return res.status(404).json({ error: 'File not found' });
    }

    // Basic MIME type detection
    const fileExtension = path.extname(filename).toLowerCase();
    const mimeType =
      fileExtension === '.pdf' ? 'application/pdf' : 'application/octet-stream';

    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `inline; filename="${filename}"`);

    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    console.error('⚠️ Error serving local file:', err.message);
    res.status(500).json({ error: 'Failed to serve file' });
  }
});

module.exports = router;