const express = require('express');
const { authUser, registerUser, logoutUser, getUserProfile, toggleWishlist } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/logout', logoutUser);
router.route('/profile').get(protect, getUserProfile);
router.route('/wishlist/:id').post(protect, toggleWishlist);

module.exports = router;
