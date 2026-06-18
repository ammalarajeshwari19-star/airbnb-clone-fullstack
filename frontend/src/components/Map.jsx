import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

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
