import { useState, useEffect, useContext } from 'react';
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
                <p className="font-medium mt-1">$${listing.price} / night</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Dashboard;
