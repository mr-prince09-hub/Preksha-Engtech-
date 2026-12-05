import fs from 'node:fs';
import path from 'node:path';
import Quote from '../models/Quote.js';
import { UPLOAD_DIR } from '../middleware/upload.js';
import { sendServerError } from '../utils/errorResponse.js';
import { sendLeadAlert } from '../utils/mailer.js';

export const createQuote = async (req, res) => {
  try {
    const {
      name,
      company,
      email,
      phone,
      service,
      componentName,
      quantity,
      material,
      message,
      preferredContact,
    } = req.body;

    const drawing = req.file
      ? {
          originalName: req.file.originalname,
          storedName: req.file.filename,
          mimeType: req.file.mimetype,
          size: req.file.size,
          storagePath: req.file.path,
        }
      : null;

    const quote = await Quote.create({
      name,
      company: company || '',
      email,
      phone,
      service,
      componentName: componentName || '',
      quantity: quantity || '',
      material: material || '',
      message: message || '',
      preferredContact: preferredContact || 'phone',
      drawing,
    });

    void sendLeadAlert({ type: 'quote', record: quote });

    return res.status(201).json({
      success: true,
      message: 'Quote request submitted successfully.',
      data: {
        id: quote._id,
        hasDrawing: Boolean(quote.drawing?.storedName),
        createdAt: quote.createdAt,
      },
    });
  } catch (error) {
    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlink(req.file.path, () => {});
    }
    return sendServerError(res, 'Server error while submitting quote request.', error);
  }
};

export const getQuotes = async (_req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: quotes.length,
      data: quotes,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching quotes.', error);
  }
};

export const downloadQuoteDrawing = async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);
    if (!quote || !quote.drawing?.storedName) {
      return res.status(404).json({
        success: false,
        message: 'Drawing not found for this quote.',
      });
    }

    const safeFileName = path.basename(quote.drawing.storedName);
    const resolvedPath = path.resolve(UPLOAD_DIR, safeFileName);
    if (!resolvedPath.startsWith(UPLOAD_DIR + path.sep) || !fs.existsSync(resolvedPath)) {
      return res.status(404).json({
        success: false,
        message: 'Uploaded drawing file is unavailable.',
      });
    }

    return res.download(resolvedPath, quote.drawing.originalName || safeFileName);
  } catch (error) {
    return sendServerError(res, 'Server error while downloading drawing.', error);
  }
};
