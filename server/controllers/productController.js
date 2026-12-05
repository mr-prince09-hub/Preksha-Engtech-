import Product from '../models/Product.js';
import { sendServerError } from '../utils/errorResponse.js';

const pickProductFields = (body) => {
  const fields = {};
  for (const key of ['title', 'category', 'description', 'image']) {
    if (body[key] !== undefined) {
      fields[key] = body[key];
    }
  }
  return fields;
};

export const getProducts = async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching products.', error);
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }
    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching product.', error);
  }
};

export const createProduct = async (req, res) => {
  try {
    const { title, category, description, image } = req.body;

    const product = await Product.create({
      title,
      category,
      description,
      image: image || '',
    });

    return res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      data: product,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while creating product.', error);
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updates = pickProductFields(req.body);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update.',
      });
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      data: product,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while updating product.', error);
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully.',
    });
  } catch (error) {
    return sendServerError(res, 'Server error while deleting product.', error);
  }
};
