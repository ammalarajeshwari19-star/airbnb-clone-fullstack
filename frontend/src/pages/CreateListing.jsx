import { useState } from 'react';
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
