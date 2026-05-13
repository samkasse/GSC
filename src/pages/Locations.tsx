import React from 'react';
import { MapPin, Navigation, Phone, Mail } from 'lucide-react';

export default function Locations() {
  const locations = [
    {
      name: 'Kanungu Coffee Farms',
      type: 'Origin & Farming',
      address: 'Bwindi Edge, Kanungu District, Uganda',
      desc: 'Where our specialty Arabica is grown under the shade of the Bwindi Impenetrable Forest.',
      coords: '-0.8833, 29.7833'
    },
    {
      name: 'Kisoro Volcanic Estates',
      type: 'High-Altitude Farming',
      address: 'Mount Sabinyo Slopes, Kisoro, Uganda',
      desc: 'Famous for Lake Mutanda and fertile volcanic soil giving high-density specialty beans.',
      coords: '-1.2833, 29.6833'
    },
    {
      name: 'Bushenyi Processing Center',
      type: 'Washing & Milling',
      address: 'Main Road, Bushenyi, Uganda',
      desc: 'State-of-the-art eco-friendly washing station and drying beds.',
      coords: '-0.5333, 30.1833'
    },
    {
      name: 'Ntungamo Collection Point',
      type: 'Regional Hub',
      address: 'Mbarara-Kabale Rd, Ntungamo, Uganda',
      desc: 'Central collection point for smallholder farmers across the southwest region.',
      coords: '-0.8795, 30.2641'
    },
    {
      name: 'Kampala Central Warehouse',
      type: 'Storage & Export',
      address: 'Industrial Area, Kampala, Uganda',
      desc: 'Climate-controlled storage and global export logistics hub.',
      coords: '0.3136, 32.5811'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-800">Maps & Directions</h2>
          <p className="text-sm text-stone-500 mt-1">Find our facilities across Uganda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          {locations.map((loc, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-stone-200 hover:border-emerald-500 transition-colors cursor-pointer">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">{loc.type}</span>
                  <h3 className="text-lg font-medium text-stone-900 mt-2">{loc.name}</h3>
                </div>
                <MapPin className="w-5 h-5 text-emerald-600 mt-1" />
              </div>
              <p className="text-sm text-stone-500 mt-2">{loc.address}</p>
              <p className="text-sm text-stone-600 mt-3 font-light">{loc.desc}</p>
              
              <div className="mt-4 pt-4 border-t border-stone-100 flex gap-3">
                <button className="flex-1 flex items-center justify-center px-3 py-2 bg-emerald-50 text-emerald-700 text-sm font-medium rounded-lg hover:bg-emerald-100 transition-colors">
                  <Navigation className="w-4 h-4 mr-2" />
                  Directions
                </button>
              </div>
            </div>
          ))}

          <div className="bg-emerald-900 text-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium mb-4">Contact Us</h3>
            <div className="space-y-3 font-light">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-emerald-400" />
                <span>+256 800 123 456</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-emerald-400" />
                <a href="mailto:SamAgabaK@gmail.com" className="hover:text-amber-400 transition-colors">SamAgabaK@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-stone-200 rounded-xl overflow-hidden shadow-sm min-h-[500px] relative border border-stone-200">
          {/* Simulated Map View using iframe to Google Maps for Uganda */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.754894625368!2d29.7833!3d-0.8833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwNTInNjAuMCJTIDI5wrA0NycwMC4wIkU!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            className="absolute inset-0"
            title="Map of Kanungu"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
