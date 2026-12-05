import Contact from '../models/Contact.js';
import { sendServerError } from '../utils/errorResponse.js';
import { sendLeadAlert } from '../utils/mailer.js';

export const createContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      phone: phone || '',
      subject,
      message,
    });

    void sendLeadAlert({ type: 'contact', record: contact });

    return res.status(201).json({
      success: true,
      message: 'Contact inquiry submitted successfully.',
      data: {
        id: contact._id,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    return sendServerError(res, 'Server error while submitting contact inquiry.', error);
  }
};

export const getContacts = async (_req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching contacts.', error);
  }
};
