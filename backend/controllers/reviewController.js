const Review = require('../models/Review');
const Listing = require('../models/Listing');

// @desc    Create new review
// @route   POST /api/reviews
const createReview = async (req, res) => {
    const { listingId, rating, comment } = req.body;

    const listing = await Listing.findById(listingId);
    if (!listing) {
        res.status(404);
        throw new Error('Listing not found');
    }

    const alreadyReviewed = await Review.findOne({ user: req.user._id, listing: listingId });
    if (alreadyReviewed) {
        res.status(400);
        throw new Error('Listing already reviewed');
    }

    const review = await Review.create({
        user: req.user._id,
        listing: listingId,
        rating: Number(rating),
        comment
    });

    const reviews = await Review.find({ listing: listingId });
    listing.numReviews = reviews.length;
    listing.ratings = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
    await listing.save();

    res.status(201).json(review);
};

// @desc    Get reviews for listing
// @route   GET /api/reviews/:listingId
const getListingReviews = async (req, res) => {
    const reviews = await Review.find({ listing: req.params.listingId }).populate('user', 'name profileImage');
    res.json(reviews);
};

module.exports = { createReview, getListingReviews };
