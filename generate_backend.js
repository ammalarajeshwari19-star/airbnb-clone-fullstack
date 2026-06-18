const fs = require('fs');
const path = require('path');

const backendDir = path.join(__dirname, 'backend');

const files = {
  'package.json': `{
  "name": "airbnb-clone-backend",
  "version": "1.0.0",
  "description": "Backend for Airbnb Clone",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node seed.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cookie-parser": "^1.4.6",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^7.5.0",
    "multer": "^1.4.5-lts.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}`,
  '.env.example': `PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/airbnb-clone
JWT_SECRET=supersecretjwtkey12345
NODE_ENV=development
`,
  'server.js': `const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // Vite default
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve local uploads

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/listings', require('./routes/listingRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));

// Error Middleware
app.use(require('./middleware/errorMiddleware').errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(\`Server running in \${process.env.NODE_ENV} mode on port \${PORT}\`));
`,
  'config/db.js': `const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/airbnb-clone';
        const conn = await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(\`MongoDB Connected: \${conn.connection.host}\`);
    } catch (error) {
        console.error(\`Error: \${error.message}\`);
        process.exit(1);
    }
};

module.exports = connectDB;
`,
  'models/User.js': `const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profileImage: { type: String, default: '' },
    isHost: { type: Boolean, default: false },
    isAdmin: { type: Boolean, default: false },
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Listing' }]
}, { timestamps: true });

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('User', userSchema);
`,
  'models/Listing.js': `const mongoose = require('mongoose');

const listingSchema = mongoose.Schema({
    host: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    location: {
        country: { type: String, required: true },
        city: { type: String, required: true },
        address: { type: String, required: true },
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    bedrooms: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    guests: { type: Number, required: true },
    amenities: [{ type: String }],
    images: [{ type: String }],
    ratings: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Listing', listingSchema);
`,
  'models/Booking.js': `const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    listing: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Listing' },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    guests: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Confirmed' },
    paymentId: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
`,
  'models/Review.js': `const mongoose = require('mongoose');

const reviewSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    listing: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Listing' },
    rating: { type: Number, required: true },
    comment: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
`,
  'middleware/authMiddleware.js': `const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token = req.cookies.jwt;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretjwtkey12345');
            req.user = await User.findById(decoded.userId).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin };
`,
  'middleware/errorMiddleware.js': `const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};

module.exports = { errorHandler };
`,
  'middleware/uploadMiddleware.js': `const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, \`\${file.fieldname}-\${Date.now()}\${path.extname(file.originalname)}\`);
    }
});

const upload = multer({ storage });
module.exports = upload;
`,
  'utils/generateToken.js': `const jwt = require('jsonwebtoken');

const generateToken = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET || 'supersecretjwtkey12345', {
        expiresIn: '30d',
    });

    res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000,
    });
};

module.exports = generateToken;
`,
  'controllers/authController.js': `const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Auth user & get token
// @route   POST /api/auth/login
const authUser = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        generateToken(res, user._id);
        res.json({ _id: user._id, name: user.name, email: user.email, isHost: user.isHost, isAdmin: user.isAdmin, profileImage: user.profileImage });
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
};

// @desc    Register a new user
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const user = await User.create({ name, email, password });

    if (user) {
        generateToken(res, user._id);
        res.status(201).json({ _id: user._id, name: user.name, email: user.email, isHost: user.isHost, isAdmin: user.isAdmin });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
};

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
const logoutUser = (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({ message: 'Logged out successfully' });
};

// @desc    Get user profile
// @route   GET /api/auth/profile
const getUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id).populate('wishlist');
    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
};

// @desc    Toggle wishlist
// @route   POST /api/auth/wishlist/:id
const toggleWishlist = async (req, res) => {
    const user = await User.findById(req.user._id);
    const listingId = req.params.id;

    if (user) {
        const index = user.wishlist.indexOf(listingId);
        if (index > -1) {
            user.wishlist.splice(index, 1);
        } else {
            user.wishlist.push(listingId);
        }
        await user.save();
        res.json(user.wishlist);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
};

module.exports = { authUser, registerUser, logoutUser, getUserProfile, toggleWishlist };
`,
  'controllers/listingController.js': `const Listing = require('../models/Listing');

// @desc    Fetch all listings
// @route   GET /api/listings
const getListings = async (req, res) => {
    const { category, country, city, search } = req.query;
    let query = {};
    
    if (category) query.category = category;
    if (country) query['location.country'] = { $regex: country, $options: 'i' };
    if (city) query['location.city'] = { $regex: city, $options: 'i' };
    if (search) query.title = { $regex: search, $options: 'i' };

    const listings = await Listing.find(query).populate('host', 'name profileImage');
    res.json(listings);
};

// @desc    Fetch single listing
// @route   GET /api/listings/:id
const getListingById = async (req, res) => {
    const listing = await Listing.findById(req.params.id).populate('host', 'name profileImage');
    if (listing) {
        res.json(listing);
    } else {
        res.status(404);
        throw new Error('Listing not found');
    }
};

// @desc    Create a listing
// @route   POST /api/listings
const createListing = async (req, res) => {
    const { title, description, price, category, country, city, address, lat, lng, bedrooms, bathrooms, guests, amenities } = req.body;
    let images = [];
    if (req.files) {
        images = req.files.map(file => \`/uploads/\${file.filename}\`);
    }

    const listing = new Listing({
        host: req.user._id,
        title,
        description,
        price,
        category,
        location: { country, city, address, lat, lng },
        bedrooms,
        bathrooms,
        guests,
        amenities: amenities ? JSON.parse(amenities) : [],
        images
    });

    const createdListing = await listing.save();
    
    // Update user to be a host if not already
    req.user.isHost = true;
    await req.user.save();
    
    res.status(201).json(createdListing);
};

// @desc    Get user's listings
// @route   GET /api/listings/my-listings
const getMyListings = async (req, res) => {
    const listings = await Listing.find({ host: req.user._id });
    res.json(listings);
};

module.exports = { getListings, getListingById, createListing, getMyListings };
`,
  'controllers/bookingController.js': `const Booking = require('../models/Booking');

// @desc    Create new booking
// @route   POST /api/bookings
const createBooking = async (req, res) => {
    const { listing, checkIn, checkOut, guests, totalPrice } = req.body;

    // Check for double booking
    const existingBooking = await Booking.findOne({
        listing,
        $or: [
            { checkIn: { $lt: checkOut, $gte: checkIn } },
            { checkOut: { $gt: checkIn, $lte: checkOut } }
        ],
        status: { $ne: 'Cancelled' }
    });

    if (existingBooking) {
        res.status(400);
        throw new Error('Dates are already booked');
    }

    const booking = new Booking({
        user: req.user._id,
        listing,
        checkIn,
        checkOut,
        guests,
        totalPrice,
        paymentId: 'mock_payment_' + Date.now() // Mock payment
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
};

// @desc    Get user bookings
// @route   GET /api/bookings/my-trips
const getMyBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id }).populate('listing');
    res.json(bookings);
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
const cancelBooking = async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
        if (booking.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to cancel this booking');
        }
        booking.status = 'Cancelled';
        await booking.save();
        res.json({ message: 'Booking cancelled' });
    } else {
        res.status(404);
        throw new Error('Booking not found');
    }
};

module.exports = { createBooking, getMyBookings, cancelBooking };
`,
  'controllers/reviewController.js': `const Review = require('../models/Review');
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
`,
  'routes/authRoutes.js': `const express = require('express');
const { authUser, registerUser, logoutUser, getUserProfile, toggleWishlist } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/logout', logoutUser);
router.route('/profile').get(protect, getUserProfile);
router.route('/wishlist/:id').post(protect, toggleWishlist);

module.exports = router;
`,
  'routes/listingRoutes.js': `const express = require('express');
const { getListings, getListingById, createListing, getMyListings } = require('../controllers/listingController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const router = express.Router();

router.route('/').get(getListings).post(protect, upload.array('images', 5), createListing);
router.route('/my-listings').get(protect, getMyListings);
router.route('/:id').get(getListingById);

module.exports = router;
`,
  'routes/bookingRoutes.js': `const express = require('express');
const { createBooking, getMyBookings, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').post(protect, createBooking);
router.route('/my-trips').get(protect, getMyBookings);
router.route('/:id/cancel').put(protect, cancelBooking);

module.exports = router;
`,
  'routes/reviewRoutes.js': `const express = require('express');
const { createReview, getListingReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').post(protect, createReview);
router.route('/:listingId').get(getListingReviews);

module.exports = router;
`,
  'seed.js': `const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Listing = require('./models/Listing');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/airbnb-clone');
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

const seedData = async () => {
    try {
        await connectDB();
        await User.deleteMany();
        await Listing.deleteMany();

        const host = await User.create({
            name: 'John Host',
            email: 'host@example.com',
            password: 'password123',
            isHost: true
        });

        const cities = ['Goa', 'Hyderabad', 'Mumbai', 'Delhi', 'Bangalore', 'Kerala', 'Manali', 'Ooty', 'Jaipur'];
        const categories = ['Beach', 'Mountains', 'Lake', 'Tiny Homes', 'Luxe'];

        const listings = [];
        for (let i = 0; i < 50; i++) {
            const city = cities[Math.floor(Math.random() * cities.length)];
            listings.push({
                host: host._id,
                title: \`Beautiful stay in \${city}\`,
                description: 'A wonderful place to relax and enjoy your vacation. Enjoy the scenic views and comfortable amenities.',
                price: Math.floor(Math.random() * 500) + 50,
                category: categories[Math.floor(Math.random() * categories.length)],
                location: {
                    country: 'India',
                    city: city,
                    address: \`123 \${city} Street\`,
                    lat: 20.0 + Math.random() * 5,
                    lng: 75.0 + Math.random() * 5
                },
                bedrooms: Math.floor(Math.random() * 4) + 1,
                bathrooms: Math.floor(Math.random() * 3) + 1,
                guests: Math.floor(Math.random() * 6) + 2,
                amenities: ['Wifi', 'Kitchen', 'AC', 'TV', 'Pool'],
                images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80'],
                ratings: 4.5,
                numReviews: Math.floor(Math.random() * 20)
            });
        }

        await Listing.insertMany(listings);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
`
};

for (const [relativePath, content] of Object.entries(files)) {
    const fullPath = path.join(backendDir, relativePath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(fullPath, content);
}
console.log('Backend files generated.');
