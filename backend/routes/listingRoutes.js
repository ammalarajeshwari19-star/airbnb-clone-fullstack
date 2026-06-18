const express = require('express');
const { getListings, getListingById, createListing, getMyListings } = require('../controllers/listingController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const router = express.Router();

router.route('/').get(getListings).post(protect, upload.array('images', 5), createListing);
router.route('/my-listings').get(protect, getMyListings);
router.route('/:id').get(getListingById);

module.exports = router;
