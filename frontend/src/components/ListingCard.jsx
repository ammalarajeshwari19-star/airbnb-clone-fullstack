import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const ListingCard = ({ listing }) => {
  const [isLiked, setIsLiked] = useState(false);

  const toggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <Link to={`/listing/${listing._id}`} className="group flex flex-col gap-3 cursor-pointer">
      <div className="aspect-[20/19] w-full relative overflow-hidden rounded-xl">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={true}
          pagination={{ clickable: true }}
          className="h-full w-full group/swiper"
          onClick={(e) => e.stopPropagation()} // Prevent swiper clicks from triggering link
        >
          {listing.images.map((img, index) => (
            <SwiperSlide key={index}>
              <img 
                src={img} 
                alt={`${listing.title} - \${index}`} 
                className="object-cover h-full w-full"
                loading="lazy"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Heart Button */}
        <button 
          onClick={toggleLike}
          className="absolute top-3 right-3 z-10 hover:scale-110 transition duration-200"
        >
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', fill: isLiked ? '#FF385C' : 'rgba(0, 0, 0, 0.5)', height: '24px', width: '24px', stroke: 'white', strokeWidth: '2', overflow: 'visible'}}>
            <path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"></path>
          </svg>
        </button>

        {/* Guest Favorite Badge Mock */}
        {listing.ratings > 4.8 && (
          <div className="absolute top-3 left-3 z-10 bg-white px-2 py-1 rounded-md shadow-sm font-semibold text-xs whitespace-nowrap">
            Guest favorite
          </div>
        )}
      </div>

      <div className="flex justify-between items-start mt-1 px-1">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-[15px] truncate">{listing.location.city}, {listing.location.country}</h3>
          <p className="text-gray-500 text-[15px] mt-[2px]">{listing.distance} kilometers away</p>
          <p className="text-gray-500 text-[15px] mt-[2px]">{listing.availableDates}</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="font-semibold text-[15px]">₹{listing.price.toLocaleString('en-IN')}</span>
            <span className="text-gray-900 text-[15px]">night</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <FaStar size={12} className="text-gray-900" />
          <span className="text-[15px] font-medium">{listing.ratings > 0 ? listing.ratings : 'New'}</span>
        </div>
      </div>
    </Link>
  );
};
export default ListingCard;
