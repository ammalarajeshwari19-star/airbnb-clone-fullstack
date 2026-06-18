import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { FaStar, FaShare, FaHeart, FaWifi, FaCar, FaSwimmingPool, FaSnowflake, FaChevronDown } from 'react-icons/fa';
import Map from '../components/Map';
import { AuthContext } from '../context/AuthContext';
import ImageGalleryModal from '../components/ImageGalleryModal';

const ListingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [listing, setListing] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [showGallery, setShowGallery] = useState(false);
  const [initialSlide, setInitialSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchListing = async () => {
      const { data } = await api.get(`/listings/${id}`);
      setListing(data);
    };
    fetchListing();
  }, [id]);

  const openGallery = (index) => {
    setInitialSlide(index);
    setShowGallery(true);
  };

  if (!listing) return (
    <div className="max-w-[1120px] mx-auto px-6 py-8 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
      <div className="h-96 bg-gray-200 rounded-2xl w-full"></div>
    </div>
  );

  const days = (checkIn && checkOut) ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) : 0;
  const isValidDates = days > 0;
  
  const basePrice = isValidDates ? days * listing.price : listing.price;
  const cleaningFee = isValidDates ? 1200 : 0;
  const serviceFee = isValidDates ? Math.floor(basePrice * 0.12) : 0;
  const taxes = isValidDates ? Math.floor(basePrice * 0.18) : 0;
  const totalPrice = isValidDates ? basePrice + cleaningFee + serviceFee + taxes : basePrice;

  const handleBooking = async () => {
    if (!user) return navigate('/login');
    if (!isValidDates) return alert('Select valid check-in and checkout dates');
    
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

  return (
    <>
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-6 pb-20">
        <h1 className="text-[26px] font-semibold text-gray-900 leading-tight">{listing.title}</h1>
        
        <div className="flex justify-between items-end mt-2 text-[15px] font-medium text-gray-900">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1"><FaStar size={14}/> {listing.ratings > 0 ? listing.ratings : 'New'}</span>
            <span>·</span>
            <span className="underline cursor-pointer">{listing.numReviews} reviews</span>
            <span>·</span>
            <span className="underline cursor-pointer">{listing.location.city}, {listing.location.country}</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition underline">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentcolor', strokeWidth: '2', overflow: 'visible'}}><path d="m27 18v9c0 1.1-.9 2-2 2h-18c-1.1 0-2-.9-2-2v-9m11-15v21m-10-11 9.3-9.3c.4-.4 1-.4 1.4 0l9.3 9.3" fill="none"></path></svg>
              Share
            </button>
            <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition underline">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentcolor', strokeWidth: '2', overflow: 'visible'}}><path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"></path></svg>
              Save
            </button>
          </div>
        </div>

        {/* 5-Image Collage */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 mt-6 h-[460px] rounded-xl overflow-hidden relative group">
          <div className="col-span-2 row-span-2 relative cursor-pointer" onClick={() => openGallery(0)}>
            <img src={listing.images[0]} className="object-cover w-full h-full hover:brightness-90 transition duration-300" alt="Main" />
          </div>
          {listing.images.slice(1, 5).map((img, i) => (
            <div key={i} className="relative cursor-pointer" onClick={() => openGallery(i+1)}>
              <img src={img} className="object-cover w-full h-full hover:brightness-90 transition duration-300" alt={`Sub \${i+1}`} />
            </div>
          ))}
          <button 
            onClick={() => openGallery(0)}
            className="absolute bottom-6 right-6 bg-white border border-gray-900 px-4 py-1.5 rounded-lg font-semibold text-sm hover:bg-gray-50 flex items-center gap-2 shadow-sm transition"
          >
            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', height: '16px', width: '16px', fill: 'currentcolor'}}><path d="m14.6 15.6-3.8-3.8a6.5 6.5 0 1 1 1-1l3.8 3.8-1 1zm-8.1-13.1a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"></path></svg>
            Show all photos
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          {/* Left Column */}
          <div className="flex-[2] max-w-[653px]">
            <div className="flex justify-between items-center pb-6 border-b border-gray-200">
              <div>
                <h2 className="text-[22px] font-semibold">Entire {listing.category.toLowerCase()} hosted by {listing.host.name}</h2>
                <ol className="flex text-[16px] text-gray-900 mt-1 gap-1">
                  <li>{listing.guests} guests</li>
                  <li>·</li>
                  <li>{listing.bedrooms} bedrooms</li>
                  <li>·</li>
                  <li>{listing.bathrooms} baths</li>
                </ol>
              </div>
              <div className="w-14 h-14 rounded-full overflow-hidden border">
                <img src={listing.host.profileImage} alt="Host" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="py-8 border-b border-gray-200 flex flex-col gap-6">
               <div className="flex gap-4">
                 <FaStar size={24} className="mt-1" />
                 <div>
                   <h3 className="font-semibold text-lg text-gray-900">Highly rated Host</h3>
                   <p className="text-gray-500">{listing.host.name} has received great reviews from recent guests.</p>
                 </div>
               </div>
               <div className="flex gap-4">
                 <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', height: '24px', width: '24px', fill: 'currentcolor'}} className="mt-1"><path d="M26 2a1 1 0 0 1 .92.62L31 13v15a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V13L5.08 2.62A1 1 0 0 1 6 2h20zm3 13H3v12h26V15zm-16 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm11.36-11H7.64L4.2 13h23.6l-3.44-9z"></path></svg>
                 <div>
                   <h3 className="font-semibold text-lg text-gray-900">Great location</h3>
                   <p className="text-gray-500">100% of recent guests gave the location a 5-star rating.</p>
                 </div>
               </div>
               <div className="flex gap-4">
                 <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', height: '24px', width: '24px', fill: 'currentcolor'}} className="mt-1"><path d="m22.5 4c3.59 0 6.5 2.91 6.5 6.5s-2.91 6.5-6.5 6.5h-13c-3.59 0-6.5-2.91-6.5-6.5s2.91-6.5 6.5-6.5h13zm0 2h-13c-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5h13c2.48 0 4.5-2.02 4.5-4.5s-2.02-4.5-4.5-4.5zm-5.5 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"></path></svg>
                 <div>
                   <h3 className="font-semibold text-lg text-gray-900">Free cancellation</h3>
                   <p className="text-gray-500">Cancel up to 24 hours before check-in for a full refund.</p>
                 </div>
               </div>
            </div>
            
            <div className="py-8 border-b border-gray-200">
              <h2 className="text-[22px] font-semibold mb-4">About this space</h2>
              <p className="text-gray-800 leading-relaxed">{listing.description}</p>
            </div>

            <div className="py-8 border-b border-gray-200">
              <h2 className="text-[22px] font-semibold mb-6">What this place offers</h2>
              <div className="grid grid-cols-2 gap-4">
                {listing.amenities.map(item => (
                  <div key={item} className="flex items-center gap-4 text-gray-800 pb-2">
                    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', height: '24px', width: '24px', fill: 'currentcolor'}}><path d="M26 2a1 1 0 0 1 .92.62L31 13v15a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V13L5.08 2.62A1 1 0 0 1 6 2h20zm3 13H3v12h26V15z"></path></svg>
                    <span className="text-[16px]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Booking Widget */}
          <div className="flex-1 relative">
            <div className="sticky top-28 bg-white border border-gray-200 p-6 rounded-xl shadow-airbnb transition-all mt-6">
              <div className="flex items-baseline gap-1 text-[22px] font-semibold mb-6 text-gray-900">
                ₹{listing.price.toLocaleString('en-IN')} <span className="text-[16px] font-normal text-gray-600">night</span>
              </div>
              
              <div className="border border-gray-400 rounded-xl mb-4 overflow-hidden focus-within:ring-2 focus-within:ring-black">
                <div className="flex border-b border-gray-400">
                  <div className="w-1/2 p-3 border-r border-gray-400 cursor-pointer">
                    <label className="text-[10px] font-bold text-gray-900">CHECK-IN</label>
                    <input type="date" className="w-full outline-none text-sm cursor-pointer" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
                  </div>
                  <div className="w-1/2 p-3 cursor-pointer">
                    <label className="text-[10px] font-bold text-gray-900">CHECKOUT</label>
                    <input type="date" className="w-full outline-none text-sm cursor-pointer" value={checkOut} min={checkIn} onChange={e => setCheckOut(e.target.value)} />
                  </div>
                </div>
                <div className="p-3 cursor-pointer relative">
                  <label className="text-[10px] font-bold text-gray-900">GUESTS</label>
                  <select className="w-full outline-none text-sm bg-white cursor-pointer appearance-none" value={guests} onChange={e => setGuests(e.target.value)}>
                    {[...Array(listing.guests).keys()].map(i => (
                      <option key={i+1} value={i+1}>{i+1} guest{i > 0 && 's'}</option>
                    ))}
                  </select>
                  <FaChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <button 
                onClick={handleBooking} 
                className="w-full bg-airbnb text-white py-3.5 rounded-lg font-semibold text-[16px] hover:bg-airbnbDark transition"
              >
                Reserve
              </button>
              <p className="text-center text-[14px] text-gray-500 mt-4">You won't be charged yet</p>

              {isValidDates && (
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-[16px] text-gray-600 underline">
                    <span>₹{listing.price.toLocaleString('en-IN')} x {days} nights</span>
                    <span>₹{basePrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[16px] text-gray-600 underline">
                    <span>Cleaning fee</span>
                    <span>₹{cleaningFee.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[16px] text-gray-600 underline">
                    <span>Airbnb service fee</span>
                    <span>₹{serviceFee.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[16px] text-gray-600 underline">
                    <span>Taxes</span>
                    <span>₹{taxes.toLocaleString('en-IN')}</span>
                  </div>
                  <hr className="my-4 border-gray-300" />
                  <div className="flex justify-between text-[16px] font-semibold text-gray-900">
                    <span>Total</span>
                    <span>₹{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="py-12">
          <h2 className="text-[22px] font-semibold mb-6">Where you'll be</h2>
          <Map lat={listing.location.lat} lng={listing.location.lng} title={listing.title} />
          <p className="mt-4 font-semibold text-gray-900">{listing.location.city}, {listing.location.country}</p>
        </div>
      </div>

      <ImageGalleryModal 
        images={listing.images} 
        isOpen={showGallery} 
        onClose={() => setShowGallery(false)} 
        initialSlide={initialSlide}
      />
    </>
  );
};
export default ListingDetails;
