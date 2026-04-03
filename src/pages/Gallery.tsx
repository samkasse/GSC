import React from 'react';
import { Camera, MapPin } from 'lucide-react';

export default function Gallery() {
  const images = [
    { url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800', title: 'Coffee Cherries', location: 'Kanungu Farms' },
    { url: 'https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80&w=800', title: 'Drying Process', location: 'Bushenyi Processing' },
    { url: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=800', title: 'Roasted Beans', location: 'Kampala Roastery' },
    { url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800', title: 'Morning Harvest', location: 'Kanungu Farms' },
    { url: 'https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&q=80&w=800', title: 'Quality Control', location: 'Kampala Warehouse' },
    { url: 'https://images.unsplash.com/photo-1620189507195-68309c04c4d0?auto=format&fit=crop&q=80&w=800', title: 'Pour Over', location: 'Global Buyers' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-800">Photo Gallery</h2>
          <p className="text-sm text-stone-500 mt-1">A visual journey of our coffee from farm to cup.</p>
        </div>
        <div className="bg-emerald-100 p-2 rounded-full">
          <Camera className="w-6 h-6 text-emerald-700" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <div key={idx} className="group relative bg-stone-900 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-64 object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-white font-medium text-lg">{img.title}</h3>
              <div className="flex items-center text-emerald-300 text-sm mt-1">
                <MapPin className="w-3 h-3 mr-1" />
                {img.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
