import mongoose from 'mongoose';

const drawingSchema = new mongoose.Schema(
  {
    originalName: { type: String, trim: true, default: '' },
    storedName: { type: String, trim: true, default: '' },
    mimeType: { type: String, trim: true, default: '' },
    size: { type: Number, default: 0 },
    storagePath: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const quoteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 120,
    },
    company: {
      type: String,
      trim: true,
      default: '',
      maxlength: 160,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 30,
    },
    service: {
      type: String,
      required: [true, 'Service is required'],
      trim: true,
      maxlength: 80,
    },
    componentName: {
      type: String,
      trim: true,
      default: '',
      maxlength: 160,
    },
    quantity: {
      type: String,
      trim: true,
      default: '',
      maxlength: 80,
    },
    material: {
      type: String,
      trim: true,
      default: '',
      maxlength: 120,
    },
    message: {
      type: String,
      trim: true,
      default: '',
      maxlength: 5000,
    },
    preferredContact: {
      type: String,
      enum: ['email', 'phone', 'whatsapp'],
      trim: true,
      default: 'phone',
    },
    drawing: {
      type: drawingSchema,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

quoteSchema.index({ createdAt: -1 });

const Quote = mongoose.model('Quote', quoteSchema);

export default Quote;
