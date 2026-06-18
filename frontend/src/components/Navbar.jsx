import { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaSearch, FaGlobe, FaBars } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`sticky top-0 z-50 bg-white transition-all duration-300 ${isScrolled ? 'border-b shadow-sm pb-4' : 'pb-6 pt-2'}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex-1 flex items-center gap-2">
            <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.5 0C17.5 0 9.2 8.6 5.8 13.9C2.4 19.2 2.4 25.1 5.8 30.4C9.2 35.7 17.5 35 17.5 35C17.5 35 25.8 35.7 29.2 30.4C32.6 25.1 32.6 19.2 29.2 13.9C25.8 8.6 17.5 0 17.5 0ZM17.5 24.5C14.1 24.5 11.4 21.8 11.4 18.4C11.4 15 14.1 12.3 17.5 12.3C20.9 12.3 23.6 15 23.6 18.4C23.6 21.8 20.9 24.5 17.5 24.5Z" fill="#FF385C"/>
            </svg>
            <span className="text-airbnb font-bold text-xl hidden lg:block tracking-tight">airbnb</span>
          </Link>

          {/* Search Bar - Compressed */}
          <AnimatePresence>
            {!searchExpanded && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setSearchExpanded(true)}
                className="flex-1 flex justify-center cursor-pointer"
              >
                <div className="flex items-center justify-between border rounded-full py-2 px-4 shadow-sm hover:shadow-airbnb transition duration-200 border-gray-300 w-auto">
                  <div className="font-semibold px-4 border-r border-gray-300 text-sm whitespace-nowrap">Anywhere</div>
                  <div className="font-semibold px-4 border-r border-gray-300 text-sm whitespace-nowrap">Any week</div>
                  <div className="text-gray-500 px-4 text-sm whitespace-nowrap">Add guests</div>
                  <div className="bg-airbnb text-white p-2 rounded-full">
                    <FaSearch size={12} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* User Menu */}
          <div className="flex-1 flex items-center justify-end gap-2">
            <Link to={user?.isHost ? '/dashboard' : '/create-listing'} className="hidden md:block text-sm font-semibold hover:bg-gray-100 px-4 py-2.5 rounded-full transition">
              Airbnb your home
            </Link>
            <div className="hidden md:flex hover:bg-gray-100 p-2.5 rounded-full transition cursor-pointer">
              <FaGlobe size={16} className="text-gray-700" />
            </div>
            
            <div className="relative">
              <div 
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-3 border border-gray-300 rounded-full py-1.5 px-2 hover:shadow-md transition cursor-pointer bg-white"
              >
                <FaBars size={14} className="ml-2 text-gray-600" />
                <div className="w-8 h-8 bg-gray-500 rounded-full text-white flex items-center justify-center overflow-hidden">
                  {user && user.profileImage ? (
                    <img src={user.profileImage} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <FaUserCircle size={32} className="text-gray-500 bg-white" />
                  )}
                </div>
              </div>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl shadow-airbnb py-2 border text-sm">
                  {user ? (
                    <>
                      <Link to="/my-trips" className="block px-4 py-3 hover:bg-gray-100 font-semibold" onClick={()=>setShowMenu(false)}>Trips</Link>
                      <Link to="/wishlist" className="block px-4 py-3 hover:bg-gray-100 font-semibold" onClick={()=>setShowMenu(false)}>Wishlists</Link>
                      <hr className="my-1 border-gray-200" />
                      <Link to="/create-listing" className="block px-4 py-3 hover:bg-gray-100" onClick={()=>setShowMenu(false)}>Airbnb your home</Link>
                      <Link to="/dashboard" className="block px-4 py-3 hover:bg-gray-100" onClick={()=>setShowMenu(false)}>Host Dashboard</Link>
                      <hr className="my-1 border-gray-200" />
                      <button onClick={() => { logout(); setShowMenu(false); }} className="block w-full text-left px-4 py-3 hover:bg-gray-100">Log out</button>
                    </>
                  ) : (
                    <>
                      <Link to="/register" className="block px-4 py-3 hover:bg-gray-100 font-semibold" onClick={()=>setShowMenu(false)}>Sign up</Link>
                      <Link to="/login" className="block px-4 py-3 hover:bg-gray-100" onClick={()=>setShowMenu(false)}>Log in</Link>
                      <hr className="my-1 border-gray-200" />
                      <Link to="/create-listing" className="block px-4 py-3 hover:bg-gray-100" onClick={()=>setShowMenu(false)}>Airbnb your home</Link>
                      <div className="block px-4 py-3 hover:bg-gray-100 cursor-pointer" onClick={()=>setShowMenu(false)}>Help</div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Expanded Search Bar */}
        <AnimatePresence>
          {searchExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 80, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full flex justify-center mt-2 pb-4"
            >
              <div className="flex bg-gray-100 rounded-full border shadow-sm w-full max-w-[850px] relative">
                <div className="flex-1 hover:bg-gray-200 rounded-full px-8 py-3 cursor-pointer transition">
                  <div className="text-xs font-bold text-gray-900">Where</div>
                  <input type="text" placeholder="Search destinations" className="bg-transparent outline-none w-full text-sm text-gray-600 truncate" />
                </div>
                <div className="w-[1px] bg-gray-300 my-3"></div>
                <div className="flex-1 hover:bg-gray-200 rounded-full px-6 py-3 cursor-pointer transition">
                  <div className="text-xs font-bold text-gray-900">Check in</div>
                  <div className="text-sm text-gray-500">Add dates</div>
                </div>
                <div className="w-[1px] bg-gray-300 my-3"></div>
                <div className="flex-1 hover:bg-gray-200 rounded-full px-6 py-3 cursor-pointer transition">
                  <div className="text-xs font-bold text-gray-900">Check out</div>
                  <div className="text-sm text-gray-500">Add dates</div>
                </div>
                <div className="w-[1px] bg-gray-300 my-3"></div>
                <div className="flex-[1.5] hover:bg-gray-200 rounded-full pl-6 pr-2 py-2 cursor-pointer transition flex justify-between items-center relative">
                  <div>
                    <div className="text-xs font-bold text-gray-900">Who</div>
                    <div className="text-sm text-gray-500">Add guests</div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); setSearchExpanded(false); }} className="bg-airbnb text-white px-5 py-3 rounded-full flex items-center gap-2 font-semibold hover:bg-airbnbDark transition">
                    <FaSearch /> Search
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Click outside to close expanded search */}
      {searchExpanded && (
        <div className="fixed inset-0 z-[-1] bg-black bg-opacity-25" onClick={() => setSearchExpanded(false)}></div>
      )}
    </div>
  );
};
export default Navbar;
