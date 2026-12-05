import Subscriber from '../models/Subscriber.js';
import { sendServerError } from '../utils/errorResponse.js';

export const createSubscriber = async (req, res) => {
  try {
    const { email } = req.body;
    const existing = await Subscriber.findOne({ email });
    if (existing) {
      return res.status(200).json({
        success: true,
        message: 'You are already subscribed to Preksha Engtech updates.',
      });
    }

    await Subscriber.create({ email });
    return res.status(201).json({
      success: true,
      message: 'Subscribed successfully to industry updates.',
    });
  } catch (error) {
    return sendServerError(res, 'Server error while subscribing.', error);
  }
};

export const getSubscribers = async (_req, res) => {
  try {
    const subscribers = await Subscriber.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: subscribers.length,
      data: subscribers,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching subscribers.', error);
  }
};
