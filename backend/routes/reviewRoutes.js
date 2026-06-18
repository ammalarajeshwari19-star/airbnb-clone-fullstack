const express = require('express');
const { createReview, getListingReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').post(protect, createReview);
router.route('/:listingId').get(getListingReviews);

module.exports = router;
