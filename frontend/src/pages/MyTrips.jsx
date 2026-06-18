import { useState, useEffect, useContext } from 'react';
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
      await api.put(`/bookings/${id}/cancel`);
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
