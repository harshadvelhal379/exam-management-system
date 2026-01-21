import { Review } from '../models/index.js';

/* ADD REVIEW */
export const addReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const userId = req.user.id;

    await Review.create({
      userId,
      productId,
      rating,
      comment
      
    });

    res.status(201).json({ message: 'Review added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add review' });
  }
};
