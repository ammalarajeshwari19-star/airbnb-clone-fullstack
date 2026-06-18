import { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { motion } from 'framer-motion';

const categories = [
  { label: 'Icons', icon: '🏰' },
  { label: 'Beach', icon: '🏖️' },
  { label: 'Amazing Views', icon: '🏔️' },
  { label: 'Trending', icon: '🔥' },
  { label: 'Luxe', icon: '💎' },
  { label: 'Tiny Homes', icon: '🏡' },
  { label: 'Cabins', icon: '🪵' },
  { label: 'Pools', icon: '🏊' },
  { label: 'Countryside', icon: '🌾' },
  { label: 'Islands', icon: '🏝️' },
  { label: 'Farms', icon: '🐄' },
  { label: 'Lakefront', icon: '🏞️' },
  { label: 'Treehouses', icon: '🌲' },
  { label: 'Castles', icon: '🏰' },
  { label: 'Mansions', icon: '🏛️' },
  { label: 'Camping', icon: '⛺' },
  { label: 'Skiing', icon: '⛷️' },
  { label: 'Surfing', icon: '🏄' },
  { label: 'Desert', icon: '🏜️' },
  { label: 'Historical Homes', icon: '🕰️' },
  { label: 'National Parks', icon: '🏞️' }
];

const CategoryRibbon = ({ selectedCat, setSelectedCat }) => {
  const rowRef = useRef(null);

  const handleClick = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative max-w-[1440px] mx-auto px-6 lg:px-10 mt-2 bg-white flex items-center">
      <div 
        className="absolute left-6 z-10 bg-gradient-to-r from-white via-white to-transparent pr-4 cursor-pointer"
        onClick={() => handleClick('left')}
      >
        <div className="w-7 h-7 border border-gray-300 rounded-full flex items-center justify-center bg-white shadow-sm hover:scale-105 transition hover:shadow-md">
          <FaChevronLeft size={12} />
        </div>
      </div>

      <div 
        ref={rowRef} 
        className="flex gap-8 overflow-x-auto scrollbar-hide py-4 px-10 scroll-smooth items-center w-full"
      >
        {categories.map((cat) => (
          <div 
            key={cat.label} 
            onClick={() => setSelectedCat(cat.label === selectedCat ? '' : cat.label)}
            className={`flex flex-col items-center gap-2 cursor-pointer whitespace-nowrap opacity-70 hover:opacity-100 transition min-w-[60px] ${selectedCat === cat.label ? 'opacity-100 border-b-2 border-black pb-1' : 'border-b-2 border-transparent pb-1'}`}
          >
            <span className="text-2xl">{cat.icon}</span>
            <span className="text-[13px] font-medium text-gray-600">{cat.label}</span>
          </div>
        ))}
      </div>

      <div 
        className="absolute right-6 z-10 bg-gradient-to-l from-white via-white to-transparent pl-4 cursor-pointer"
        onClick={() => handleClick('right')}
      >
        <div className="w-7 h-7 border border-gray-300 rounded-full flex items-center justify-center bg-white shadow-sm hover:scale-105 transition hover:shadow-md">
          <FaChevronRight size={12} />
        </div>
      </div>
      
      <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-gray-200 py-2 cursor-pointer">
        <div className="border border-gray-300 rounded-xl px-4 py-3 flex items-center gap-2 text-sm font-semibold hover:bg-gray-50 transition">
          <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', height: '14px', width: '14px', fill: 'currentcolor'}}><path d="M5 8a3 3 0 0 1 2.83 2H14v2H7.83A3 3 0 1 1 5 8zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm6-8a3 3 0 1 1-2.83 4H2V4h6.17A3 3 0 0 1 11 2zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"></path></svg>
          Filters
        </div>
      </div>
    </div>
  );
};
export default CategoryRibbon;
