const Listing = require('../models/Listing');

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
        images = req.files.map(file => `/uploads/${file.filename}`);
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
