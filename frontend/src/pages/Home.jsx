import { useState, useEffect } from 'react';
import api from '../utils/api';
import ListingCard from '../components/ListingCard';
import CategoryRibbon from '../components/CategoryRibbon';

const Home = () => {
  const [listings, setListings] = useState([]);
  const [selectedCat, setSelectedCat] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      try {
        const url = selectedCat ? `/listings?category=${encodeURIComponent(selectedCat)}` : '/listings';
        const { data } = await api.get(url);
        setListings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [selectedCat]);

  return (
    <div className="flex flex-col min-h-screen relative">
      <div className="sticky top-20 z-40 bg-white">
        <CategoryRibbon selectedCat={selectedCat} setSelectedCat={setSelectedCat} />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-6 w-full flex-grow">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(15)].map((_, i) => (
              <div key={i} className="animate-pulse flex flex-col gap-3">
                <div className="aspect-[20/19] bg-gray-200 rounded-xl"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20">
            <h2 className="text-2xl font-semibold mb-2">No exact matches</h2>
            <p className="text-gray-500">Try changing or removing some of your filters or adjusting your search area.</p>
            <button 
              onClick={() => setSelectedCat('')}
              className="mt-6 border border-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Remove all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 gap-y-10">
            {listings.map(listing => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default Home;
