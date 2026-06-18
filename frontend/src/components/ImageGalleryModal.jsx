import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Zoom, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/zoom';

const ImageGalleryModal = ({ images, isOpen, onClose, initialSlide = 0 }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-white flex flex-col"
        >
          <div className="flex justify-between items-center p-6 border-b">
            <button 
              onClick={onClose}
              className="flex items-center gap-2 hover:bg-gray-100 px-4 py-2 rounded-lg transition font-semibold"
            >
              <FaChevronLeft />
              Close
            </button>
            <div className="flex gap-4">
              <button className="hover:bg-gray-100 p-2 rounded-full transition">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentcolor', strokeWidth: '2', overflow: 'visible'}}><path d="m27 18v9c0 1.1-.9 2-2 2h-18c-1.1 0-2-.9-2-2v-9m11-15v21m-10-11 9.3-9.3c.4-.4 1-.4 1.4 0l9.3 9.3" fill="none"></path></svg>
              </button>
              <button className="hover:bg-gray-100 p-2 rounded-full transition">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentcolor', strokeWidth: '2', overflow: 'visible'}}><path d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"></path></svg>
              </button>
            </div>
          </div>
          
          <div className="flex-grow bg-black w-full flex items-center justify-center relative">
             <Swiper
              style={{
                '--swiper-navigation-color': '#fff',
                '--swiper-pagination-color': '#fff',
              }}
              modules={[Navigation, Zoom, Keyboard]}
              navigation={true}
              zoom={true}
              keyboard={{ enabled: true }}
              initialSlide={initialSlide}
              className="h-full w-full max-w-6xl"
            >
              {images.map((img, index) => (
                <SwiperSlide key={index} className="flex items-center justify-center">
                  <div className="swiper-zoom-container">
                    <img src={img} alt={`Gallery \${index}`} className="max-h-[85vh] object-contain" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default ImageGalleryModal;
