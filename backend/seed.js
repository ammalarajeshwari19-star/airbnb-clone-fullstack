const mongoose = require('mongoose');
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

        const hostNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];
        const hosts = [];
        
        for (let i = 0; i < 5; i++) {
            const host = await User.create({
                name: hostNames[i] + ' Host',
                email: `host${i}@example.com`,
                password: 'password123',
                isHost: true,
                profileImage: `https://loremflickr.com/150/150/face?random=${i}`
            });
            hosts.push(host);
        }

        const locations = [
            { city: 'Goa', lat: 15.2993, lng: 74.1240 },
            { city: 'Bangalore', lat: 12.9716, lng: 77.5946 },
            { city: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
            { city: 'Ooty', lat: 11.4102, lng: 76.6950 },
            { city: 'Kerala', lat: 10.8505, lng: 76.2711 },
            { city: 'Jaipur', lat: 26.9124, lng: 75.7873 },
            { city: 'Mumbai', lat: 19.0760, lng: 72.8777 },
            { city: 'Delhi', lat: 28.7041, lng: 77.1025 },
            { city: 'Manali', lat: 32.2396, lng: 77.1887 },
            { city: 'Pondicherry', lat: 11.9416, lng: 79.8083 },
            { city: 'Coorg', lat: 12.3375, lng: 75.8069 },
            { city: 'Shimla', lat: 31.1048, lng: 77.1734 },
            { city: 'Darjeeling', lat: 27.0360, lng: 88.2627 },
            { city: 'Munnar', lat: 10.0889, lng: 77.0595 }
        ];

        const categories = [
            'Beach', 'Amazing Views', 'Trending', 'Luxe', 'Tiny Homes', 
            'Cabins', 'Pools', 'Countryside', 'Islands', 'Farms', 
            'Lakefront', 'Treehouses', 'Castles', 'Mansions', 'Camping', 
            'Skiing', 'Surfing', 'Desert', 'Historical Homes', 'National Parks'
        ];

        const adjectives = ['Beautiful', 'Stunning', 'Cozy', 'Luxurious', 'Peaceful', 'Modern', 'Rustic', 'Spacious'];
        const nouns = ['Villa', 'Cabin', 'Cottage', 'Mansion', 'Apartment', 'House', 'Retreat', 'Estate'];
        
        const allAmenities = ['Wifi', 'Kitchen', 'Free parking on premises', 'Pool', 'Hot tub', 'Air conditioning', 'TV', 'Washer', 'Dryer', 'Patio or balcony', 'Fire pit', 'BBQ grill'];

        const listings = [];
        for (let i = 0; i < 100; i++) {
            const loc = locations[Math.floor(Math.random() * locations.length)];
            const cat = categories[Math.floor(Math.random() * categories.length)];
            const host = hosts[Math.floor(Math.random() * hosts.length)];
            
            const title = `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]} in ${loc.city}`;
            
            // Generate 5-8 images
            const numImages = Math.floor(Math.random() * 4) + 5; 
            const images = [];
            for(let j=0; j<numImages; j++) {
                images.push(`https://loremflickr.com/1200/800/house,interior?random=${i}-${j}`);
            }

            // Random amenities subset
            const shuffledAmenities = allAmenities.sort(() => 0.5 - Math.random());
            const selectedAmenities = shuffledAmenities.slice(0, Math.floor(Math.random() * 6) + 4);

            const distance = Math.floor(Math.random() * 500) + 10; // 10 to 510 kilometers away
            const nextMonth = new Date();
            nextMonth.setDate(nextMonth.getDate() + Math.floor(Math.random() * 30));
            const endMonth = new Date(nextMonth);
            endMonth.setDate(endMonth.getDate() + 5);
            
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const datesStr = `${nextMonth.getDate()} ${monthNames[nextMonth.getMonth()]} - ${endMonth.getDate()} ${monthNames[endMonth.getMonth()]}`;

            listings.push({
                host: host._id,
                title: title,
                description: `Experience the magic of ${loc.city} in this ${cat.toLowerCase()} setting. Perfect for family getaways or romantic retreats. Enjoy all the modern amenities while being close to nature.`,
                price: Math.floor(Math.random() * 1000) + 100,
                category: cat,
                location: {
                    country: 'India',
                    city: loc.city,
                    address: `${Math.floor(Math.random() * 999) + 1} ${loc.city} Road`,
                    lat: loc.lat + (Math.random() * 0.1 - 0.05),
                    lng: loc.lng + (Math.random() * 0.1 - 0.05)
                },
                distance: distance,
                availableDates: datesStr,
                bedrooms: Math.floor(Math.random() * 5) + 1,
                bathrooms: Math.floor(Math.random() * 4) + 1,
                guests: Math.floor(Math.random() * 10) + 2,
                amenities: selectedAmenities,
                images: images,
                ratings: (Math.random() * 1.5 + 3.5).toFixed(2), // 3.50 to 5.00
                numReviews: Math.floor(Math.random() * 150) + 5
            });
        }

        await Listing.insertMany(listings);
        console.log(`Successfully seeded ${listings.length} unique properties with unique images.`);
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
