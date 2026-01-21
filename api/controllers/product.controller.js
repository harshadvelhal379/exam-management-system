import { Product, Review, User } from '../models/index.js';
import sequelize from '../config/database.js';

/* =========================================================
   INSERT PRODUCT (ADMIN ONLY)
========================================================= */
export const insertProduct = async (req, res) => {
  try {
    const product = await Product.create({
      title: req.body.title,
      author: req.body.author,
      publisher: req.body.publisher,
      price: req.body.price,
      description: req.body.description,
      isbn: req.body.isbn,
      pages: req.body.pages,
      language: req.body.language,
      category: req.body.category,
      coverImage: req.body.coverImage,
      stock: req.body.stock
    });

    return res.status(201).json({
      message: 'Product added successfully',
      product
    });
  } catch (error) {
    console.error(error);

    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: error.errors.map(e => e.message)
      });
    }

    return res.status(500).json({
      message: 'Failed to add product'
    });
  }
};

/* =========================================================
   DELETE PRODUCT (ADMIN ONLY)
========================================================= */
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    await product.destroy();

    return res.json({
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Failed to delete product'
    });
  }
};

/* =========================================================
   UPDATE PRODUCT (ADMIN ONLY)
========================================================= */
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    await product.update(req.body);

    return res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error(error);

    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: error.errors.map(e => e.message)
      });
    }

    return res.status(500).json({
      message: 'Failed to update product'
    });
  }
};

/* =========================================================
   GET ALL PRODUCTS (PUBLIC)
========================================================= */
export const getAllProduct = async (req, res) => {
  try {
    const products = await Product.findAll({
      attributes: [
        'id',
        'title',
        'author',
        'publisher',
        'price',
        'coverImage',
        'stock'
      ],
      order: [['createdAt', 'DESC']]
    });

    return res.json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Failed to fetch products'
    });
  }
};

/* =========================================================
   GET SINGLE PRODUCT (PUBLIC)
========================================================= */
export const getProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    return res.json(product);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Failed to fetch product'
    });
  }
};

/* =========================================================
   PRODUCT DETAILS (WITH REVIEWS + AVG RATING)
========================================================= */
export const getProductDetails = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [
        {
          model: Review,
          as: 'reviews',
          include: [
            {
              model: User,
              as: 'user',
              attributes: ['username']
            }
          ]
        }
      ]
    });

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    const avgRating = await Review.findOne({
      where: { productId: product.id },
      attributes: [
        [sequelize.fn('AVG', sequelize.col('rating')), 'avgRating']
      ]
    });

    return res.json({
      product,
      avgRating: Number(avgRating?.dataValues?.avgRating || 0)
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Failed to fetch product details'
    });
  }
};
