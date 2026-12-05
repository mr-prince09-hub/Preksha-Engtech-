import sanitizeHtml from 'sanitize-html';
import Blog from '../models/Blog.js';
import { sendServerError } from '../utils/errorResponse.js';

const cleanBlogHtml = (html) =>
  sanitizeHtml(String(html || ''), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1', 'h2', 'h3', 'img']),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      a: ['href', 'name', 'target', 'rel'],
      img: ['src', 'alt', 'title'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
  });

const pickBlogFields = (body) => {
  const fields = {};
  for (const key of ['title', 'slug', 'category', 'excerpt', 'content', 'image', 'date']) {
    if (body[key] !== undefined) {
      fields[key] = key === 'content' ? cleanBlogHtml(body[key]) : body[key];
    }
  }
  return fields;
};

export const getBlogPosts = async (_req, res) => {
  try {
    const posts = await Blog.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching blog posts.', error);
  }
};

export const getBlogById = async (req, res) => {
  try {
    const post = await Blog.findById(req.params.id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found.',
      });
    }
    return res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching blog post.', error);
  }
};

export const getBlogBySlug = async (req, res) => {
  try {
    const post = await Blog.findOne({ slug: String(req.params.slug).toLowerCase() });
    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found with that slug.',
      });
    }
    return res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while fetching blog post by slug.', error);
  }
};

export const createBlogPost = async (req, res) => {
  try {
    const { title, slug, category, excerpt, content, image, date } = req.body;

    const generatedSlug = (
      slug ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')
    ).toLowerCase();

    const existingSlug = await Blog.findOne({ slug: generatedSlug });
    if (existingSlug) {
      return res.status(400).json({
        success: false,
        message: 'A blog post with this slug already exists.',
      });
    }

    const post = await Blog.create({
      title,
      slug: generatedSlug,
      category,
      excerpt,
      content: cleanBlogHtml(content),
      image: image || '',
      date: date || new Date().toISOString().split('T')[0],
    });

    return res.status(201).json({
      success: true,
      message: 'Blog post created successfully.',
      data: post,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while creating blog post.', error);
  }
};

export const updateBlogPost = async (req, res) => {
  try {
    const updates = pickBlogFields(req.body);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update.',
      });
    }

    const post = await Blog.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Blog post updated successfully.',
      data: post,
    });
  } catch (error) {
    return sendServerError(res, 'Server error while updating blog post.', error);
  }
};

export const deleteBlogPost = async (req, res) => {
  try {
    const post = await Blog.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully.',
    });
  } catch (error) {
    return sendServerError(res, 'Server error while deleting blog post.', error);
  }
};
