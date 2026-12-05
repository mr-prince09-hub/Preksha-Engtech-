import mongoose from 'mongoose';

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
  },
  {
    timestamps: true,
  }
);

subscriberSchema.index({ createdAt: -1 });

const Subscriber = mongoose.model('Subscriber', subscriberSchema);

export default Subscriber;
