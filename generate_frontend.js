const fs = require('fs');
const path = require('path');

const frontendDir = path.join(__dirname, 'frontend');

const files = {
  'package.json': `{
  "name": "airbnb-clone-frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.5.0",
    "framer-motion": "^10.16.4",
    "leaflet": "^1.9.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-icons": "^4.11.0",
    "react-leaflet": "^4.2.1",
    "react-router-dom": "^6.16.0",
    "swiper": "^10.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.15",
    "@types/react-dom": "^18.2.7",
    "@vitejs/plugin-react": "^4.0.3",
    "autoprefixer": "^10.4.15",
    "eslint": "^8.45.0",
    "eslint-plugin-react": "^7.32.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.3",
    "postcss": "^8.4.29",
    "tailwindcss": "^3.3.3",
    "vite": "^4.4.5"
  }
}`,
  'vite.config.js': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
`,
  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#ff385c',
        brandDark: '#e31c5f'
      }
    },
  },
  plugins: [],
}
`,
  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`,
  'index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Airbnb Clone</title>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,
  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
`,
  'src/main.jsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { AuthProvider } from './context/AuthContext.jsx';
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
`,
  'src/App.jsx': `import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ListingDetails from './pages/ListingDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateListing from './pages/CreateListing';
import MyTrips from './pages/MyTrips';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pb-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-listing" element={<CreateListing />} />
          <Route path="/my-trips" element={<MyTrips />} />
        </Routes>
      </main>
    </div>
  );
}
export default App;
`,
  'src/utils/api.js': `import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true
});

export default api;
`,
  'src/context/AuthContext.jsx': `import { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data } = await api.get('/auth/profile');
      setUser(data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data);
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    setUser(data);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
`,
  'src/components/Navbar.jsx': `import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaSearch, FaGlobe } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-brand font-bold text-2xl tracking-tighter">airbnb</span>
          </Link>

          <div className="hidden md:flex items-center justify-between border rounded-full py-2 px-4 shadow-sm hover:shadow-md transition cursor-pointer">
            <div className="font-semibold px-4 border-r">Anywhere</div>
            <div className="font-semibold px-4 border-r">Any week</div>
            <div className="text-gray-500 px-4">Add guests</div>
            <div className="bg-brand text-white p-2 rounded-full">
              <FaSearch size={14} />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to={user?.isHost ? '/dashboard' : '/create-listing'} className="hidden md:block font-semibold hover:bg-gray-100 px-4 py-2 rounded-full transition">
              Airbnb your home
            </Link>
            <div className="hover:bg-gray-100 p-2 rounded-full transition cursor-pointer">
              <FaGlobe size={18} />
            </div>
            
            <div className="group relative">
              <div className="flex items-center gap-2 border rounded-full py-2 px-4 hover:shadow-md transition cursor-pointer">
                <div className="flex flex-col gap-[2px]">
                  <div className="w-4 h-[2px] bg-gray-500"></div>
                  <div className="w-4 h-[2px] bg-gray-500"></div>
                  <div className="w-4 h-[2px] bg-gray-500"></div>
                </div>
                <FaUserCircle size={28} className="text-gray-500" />
              </div>

              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-2 hidden group-hover:block border">
                {user ? (
                  <>
                    <Link to="/my-trips" className="block px-4 py-2 hover:bg-gray-100 font-semibold">My Trips</Link>
                    <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-100 font-semibold">Dashboard</Link>
                    <hr className="my-2" />
                    <button onClick={logout} className="block w-full text-left px-4 py-2 hover:bg-gray-100">Log out</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block px-4 py-2 hover:bg-gray-100 font-semibold">Log in</Link>
                    <Link to="/register" className="block px-4 py-2 hover:bg-gray-100">Sign up</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
`,
  'src/components/ListingCard.jsx': `import { Link } from 'react-router-dom';
import { FaStar, FaHeart } from 'react-icons/fa';

const ListingCard = ({ listing }) => {
  return (
    <Link to={\`/listing/\${listing._id}\`} className="group flex flex-col gap-2">
      <div className="aspect-square w-full relative overflow-hidden rounded-xl">
        <img 
          src={listing.images[0] || 'https://via.placeholder.com/400'} 
          alt={listing.title} 
          className="object-cover h-full w-full group-hover:scale-105 transition duration-300"
        />
        <button className="absolute top-3 right-3 text-white hover:text-red-500 transition">
          <FaHeart size={24} className="drop-shadow-md opacity-80" />
        </button>
      </div>
      <div className="flex justify-between items-start mt-2">
        <div>
          <h3 className="font-semibold text-gray-900 truncate max-w-[200px]">{listing.location.city}, {listing.location.country}</h3>
          <p className="text-gray-500 text-sm truncate max-w-[200px]">{listing.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="font-semibold">$\${listing.price}</span>
            <span className="text-gray-500">night</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <FaStar size={14} />
          <span>{listing.ratings > 0 ? listing.ratings.toFixed(2) : 'New'}</span>
        </div>
      </div>
    </Link>
  );
};
export default ListingCard;
`,
  'src/pages/Home.jsx': `import { useState, useEffect } from 'react';
import api from '../utils/api';
import ListingCard from '../components/ListingCard';
import { FaUmbrellaBeach, FaMountain, FaWater, FaHome, FaGem } from 'react-icons/fa';

const categories = [
  { label: 'Beach', icon: FaUmbrellaBeach },
  { label: 'Mountains', icon: FaMountain },
  { label: 'Lake', icon: FaWater },
  { label: 'Tiny Homes', icon: FaHome },
  { label: 'Luxe', icon: FaGem },
];

const Home = () => {
  const [listings, setListings] = useState([]);
  const [selectedCat, setSelectedCat] = useState('');

  useEffect(() => {
    const fetchListings = async () => {
      const url = selectedCat ? \`/listings?category=\${selectedCat}\` : '/listings';
      const { data } = await api.get(url);
      setListings(data);
    };
    fetchListings();
  }, [selectedCat]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
      <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => (
          <div 
            key={cat.label} 
            onClick={() => setSelectedCat(cat.label === selectedCat ? '' : cat.label)}
            className={\`flex flex-col items-center gap-2 cursor-pointer whitespace-nowrap \${selectedCat === cat.label ? 'text-black border-b-2 border-black pb-2' : 'text-gray-500 hover:text-black hover:border-b-2 hover:border-gray-300 pb-2 transition'}\`}
          >
            <cat.icon size={24} />
            <span className="text-sm font-medium">{cat.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {listings.map(listing => (
          <ListingCard key={listing._id} listing={listing} />
        ))}
      </div>
      {listings.length === 0 && (
        <div className="text-center mt-20 text-gray-500 text-lg">No listings found in this category.</div>
      )}
    </div>
  );
};
export default Home;
`,
  'src/components/Map.jsx': `import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

const Map = ({ lat, lng, title }) => {
  if (!lat || !lng) return null;
  
  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden z-0">
      <MapContainer center={[lat, lng]} zoom={13} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]}>
          <Popup>{title}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};
export default Map;
`,
  'src/pages/ListingDetails.jsx': `import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { FaStar, FaShare, FaHeart, FaWifi, FaCar, FaSwimmingPool, FaSnowflake } from 'react-icons/fa';
import Map from '../components/Map';
import { AuthContext } from '../context/AuthContext';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [listing, setListing] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    const fetchListing = async () => {
      const { data } = await api.get(\`/listings/\${id}\`);
      setListing(data);
    };
    fetchListing();
  }, [id]);

  const handleBooking = async () => {
    if (!user) return navigate('/login');
    if (!checkIn || !checkOut) return alert('Select dates');
    
    const days = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    if (days <= 0) return alert('Invalid dates');

    const totalPrice = days * listing.price;
    try {
      await api.post('/bookings', {
        listing: id,
        checkIn,
        checkOut,
        guests,
        totalPrice
      });
      alert('Booking successful!');
      navigate('/my-trips');
    } catch (error) {
      alert(error.response?.data?.message || 'Error booking');
    }
  };

  if (!listing) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-3xl font-semibold">{listing.title}</h1>
      <div className="flex justify-between items-center mt-2 text-sm font-medium text-gray-700">
        <div className="flex items-center gap-2">
          <FaStar /> {listing.ratings > 0 ? listing.ratings.toFixed(2) : 'New'} · <span className="underline">{listing.numReviews} reviews</span> · <span>{listing.location.city}, {listing.location.country}</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 underline"><FaShare /> Share</button>
          <button className="flex items-center gap-1 underline"><FaHeart /> Save</button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mt-6 h-[400px] rounded-xl overflow-hidden">
        <img src={listing.images[0] || 'https://via.placeholder.com/800'} className="col-span-2 row-span-2 object-cover w-full h-full hover:opacity-90 transition cursor-pointer" alt="Main" />
        <img src={listing.images[1] || 'https://via.placeholder.com/400'} className="object-cover w-full h-full hover:opacity-90 transition cursor-pointer" alt="Sub" />
        <img src={listing.images[2] || 'https://via.placeholder.com/400'} className="object-cover w-full h-full hover:opacity-90 transition cursor-pointer" alt="Sub" />
        <img src={listing.images[3] || 'https://via.placeholder.com/400'} className="object-cover w-full h-full hover:opacity-90 transition cursor-pointer" alt="Sub" />
        <img src={listing.images[4] || 'https://via.placeholder.com/400'} className="object-cover w-full h-full hover:opacity-90 transition cursor-pointer" alt="Sub" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-8">
        <div className="col-span-2">
          <div className="flex justify-between items-center border-b pb-6">
            <div>
              <h2 className="text-2xl font-semibold">Hosted by {listing.host.name}</h2>
              <p className="text-gray-500">{listing.guests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} baths</p>
            </div>
            <div className="w-14 h-14 bg-gray-300 rounded-full flex items-center justify-center text-xl font-bold text-white overflow-hidden">
              {listing.host.profileImage ? <img src={listing.host.profileImage} alt="" /> : listing.host.name[0]}
            </div>
          </div>
          
          <div className="py-6 border-b">
            <h3 className="text-xl font-semibold mb-4">About this space</h3>
            <p className="text-gray-700 whitespace-pre-line">{listing.description}</p>
          </div>

          <div className="py-6 border-b">
            <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
            <div className="grid grid-cols-2 gap-4">
              {listing.amenities.map(item => (
                <div key={item} className="flex items-center gap-3 text-gray-700">
                  <FaWifi /> {item}
                </div>
              ))}
              {listing.amenities.length === 0 && <p className="text-gray-500">No amenities listed.</p>}
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="sticky top-28 bg-white border p-6 rounded-xl shadow-xl">
            <div className="flex items-baseline gap-1 text-2xl font-semibold mb-4">
              $\${listing.price} <span className="text-base font-normal text-gray-500">night</span>
            </div>
            
            <div className="border rounded-xl mb-4 overflow-hidden">
              <div className="flex border-b">
                <div className="w-1/2 p-3 border-r">
                  <label className="text-xs font-bold text-gray-900">CHECK-IN</label>
                  <input type="date" className="w-full outline-none text-sm" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
                </div>
                <div className="w-1/2 p-3">
                  <label className="text-xs font-bold text-gray-900">CHECKOUT</label>
                  <input type="date" className="w-full outline-none text-sm" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
                </div>
              </div>
              <div className="p-3">
                <label className="text-xs font-bold text-gray-900">GUESTS</label>
                <select className="w-full outline-none text-sm bg-white" value={guests} onChange={e => setGuests(e.target.value)}>
                  {[...Array(listing.guests).keys()].map(i => (
                    <option key={i+1} value={i+1}>{i+1} guest{i > 0 && 's'}</option>
                  ))}
                </select>
              </div>
            </div>

            <button onClick={handleBooking} className="w-full bg-brand text-white py-3 rounded-lg font-semibold hover:bg-brandDark transition">
              Reserve
            </button>
            <p className="text-center text-sm text-gray-500 mt-3">You won't be charged yet</p>
          </div>
        </div>
      </div>

      <div className="py-8">
        <h3 className="text-2xl font-semibold mb-6">Where you'll be</h3>
        <Map lat={listing.location.lat} lng={listing.location.lng} title={listing.title} />
      </div>
    </div>
  );
};
export default ListingDetails;
`,
  'src/pages/Login.jsx': `import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 border rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-center mb-6">Log in to Airbnb</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input 
          type="email" 
          placeholder="Email" 
          required 
          className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-brand"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          required 
          className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-brand"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit" className="bg-brand text-white py-3 rounded-lg font-semibold hover:bg-brandDark transition mt-2">
          Continue
        </button>
      </form>
      <div className="mt-4 text-center">
        Don't have an account? <Link to="/register" className="font-semibold underline">Sign up</Link>
      </div>
    </div>
  );
};
export default Login;
`,
  'src/pages/Register.jsx': `import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 border rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-center mb-6">Sign up for Airbnb</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Full Name" 
          required 
          className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-brand"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input 
          type="email" 
          placeholder="Email" 
          required 
          className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-brand"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          required 
          className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-brand"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit" className="bg-brand text-white py-3 rounded-lg font-semibold hover:bg-brandDark transition mt-2">
          Agree and continue
        </button>
      </form>
      <div className="mt-4 text-center">
        Already have an account? <Link to="/login" className="font-semibold underline">Log in</Link>
      </div>
    </div>
  );
};
export default Register;
`,
  'src/pages/MyTrips.jsx': `import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MyTrips = () => {
  const [bookings, setBookings] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchTrips = async () => {
      try {
        const { data } = await api.get('/bookings/my-trips');
        setBookings(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchTrips();
  }, [user, navigate]);

  const cancelBooking = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await api.put(\`/bookings/\${id}/cancel\`);
      setBookings(bookings.map(b => b._id === id ? { ...b, status: 'Cancelled' } : b));
    } catch (error) {
      alert('Error cancelling booking');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-semibold mb-8">Trips</h1>
      {bookings.length === 0 ? (
        <div className="border-t pt-8">
          <h2 className="text-xl font-medium mb-2">No trips booked... yet!</h2>
          <p className="text-gray-500 mb-4">Time to dust off your bags and start planning your next adventure</p>
          <button onClick={() => navigate('/')} className="border border-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition">
            Start searching
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map(booking => (
            <div key={booking._id} className="border rounded-xl p-4 flex flex-col gap-3 shadow-sm hover:shadow-md transition">
              <img src={booking.listing.images[0] || 'https://via.placeholder.com/300'} className="w-full h-48 object-cover rounded-lg" alt="" />
              <div>
                <h3 className="font-semibold text-lg">{booking.listing.location.city}</h3>
                <p className="text-gray-500 text-sm">{new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="font-semibold text-brand">Status: {booking.status}</span>
                  {booking.status !== 'Cancelled' && (
                    <button onClick={() => cancelBooking(booking._id)} className="text-sm underline text-gray-500 hover:text-black">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default MyTrips;
`,
  'src/pages/Dashboard.jsx': `import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [listings, setListings] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return navigate('/login');
    const fetchMyListings = async () => {
      try {
        const { data } = await api.get('/listings/my-listings');
        setListings(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchMyListings();
  }, [user, navigate]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold">Host Dashboard</h1>
        <Link to="/create-listing" className="bg-brand text-white px-6 py-2 rounded-lg font-semibold hover:bg-brandDark transition">
          Create Listing
        </Link>
      </div>
      
      <h2 className="text-xl font-medium mb-4">Your Listings</h2>
      {listings.length === 0 ? (
        <p className="text-gray-500">You have no listings. Create one to get started!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {listings.map(listing => (
            <div key={listing._id} className="border rounded-xl overflow-hidden shadow-sm">
              <img src={listing.images[0] || 'https://via.placeholder.com/300'} className="w-full h-40 object-cover" alt="" />
              <div className="p-4">
                <h3 className="font-semibold truncate">{listing.title}</h3>
                <p className="text-gray-500 text-sm">{listing.location.city}</p>
                <p className="font-medium mt-1">$\${listing.price} / night</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Dashboard;
`,
  'src/pages/CreateListing.jsx': `import { useState } from 'react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

const CreateListing = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', description: '', price: '', category: 'House', 
    country: '', city: '', address: '', lat: '', lng: '',
    bedrooms: 1, bathrooms: 1, guests: 1, amenities: ''
  });
  const [images, setImages] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setImages(e.target.files);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'amenities') {
        data.append(key, JSON.stringify(formData[key].split(',').map(s => s.trim())));
      } else {
        data.append(key, formData[key]);
      }
    });
    if (images) {
      for(let i = 0; i < images.length; i++) {
        data.append('images', images[i]);
      }
    }
    
    try {
      await api.post('/listings', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      alert('Listing created!');
      navigate('/dashboard');
    } catch (error) {
      alert('Error creating listing');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-semibold mb-6">Create a Listing</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="title" placeholder="Title" required className="border p-3 rounded" onChange={handleChange} />
        <textarea name="description" placeholder="Description" required className="border p-3 rounded h-32" onChange={handleChange}></textarea>
        
        <div className="grid grid-cols-2 gap-4">
          <input name="price" type="number" placeholder="Price per night ($)" required className="border p-3 rounded" onChange={handleChange} />
          <select name="category" className="border p-3 rounded bg-white" onChange={handleChange}>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Beach">Beach</option>
            <option value="Mountains">Mountains</option>
            <option value="Lake">Lake</option>
            <option value="Luxe">Luxe</option>
          </select>
        </div>

        <h3 className="font-semibold text-lg mt-4">Location</h3>
        <div className="grid grid-cols-2 gap-4">
          <input name="country" placeholder="Country" required className="border p-3 rounded" onChange={handleChange} />
          <input name="city" placeholder="City" required className="border p-3 rounded" onChange={handleChange} />
        </div>
        <input name="address" placeholder="Address" required className="border p-3 rounded" onChange={handleChange} />
        <div className="grid grid-cols-2 gap-4">
          <input name="lat" type="number" step="any" placeholder="Latitude (e.g. 40.7128)" required className="border p-3 rounded" onChange={handleChange} />
          <input name="lng" type="number" step="any" placeholder="Longitude (e.g. -74.0060)" required className="border p-3 rounded" onChange={handleChange} />
        </div>

        <h3 className="font-semibold text-lg mt-4">Details</h3>
        <div className="grid grid-cols-3 gap-4">
          <div><label className="text-xs">Bedrooms</label><input name="bedrooms" type="number" min="1" defaultValue="1" className="border p-3 rounded w-full" onChange={handleChange} /></div>
          <div><label className="text-xs">Bathrooms</label><input name="bathrooms" type="number" min="1" defaultValue="1" className="border p-3 rounded w-full" onChange={handleChange} /></div>
          <div><label className="text-xs">Guests</label><input name="guests" type="number" min="1" defaultValue="1" className="border p-3 rounded w-full" onChange={handleChange} /></div>
        </div>

        <input name="amenities" placeholder="Amenities (comma separated e.g. Wifi, Pool)" className="border p-3 rounded" onChange={handleChange} />

        <h3 className="font-semibold text-lg mt-4">Images</h3>
        <input type="file" multiple accept="image/*" onChange={handleFileChange} className="border p-3 rounded" />

        <button type="submit" className="bg-brand text-white font-semibold py-3 rounded-lg mt-4 hover:bg-brandDark">
          Publish Listing
        </button>
      </form>
    </div>
  );
};
export default CreateListing;
`
};

for (const [relativePath, content] of Object.entries(files)) {
    const fullPath = path.join(frontendDir, relativePath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(fullPath, content);
}
console.log('Frontend files generated.');
