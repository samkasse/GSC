import React, { useState, useEffect } from 'react';
import { useAuth } from '../lib/AuthContext';
import { blockchain, CoffeeBatch } from '../lib/blockchain';
import { Plus, Upload, FileText, Camera } from 'lucide-react';
import { format } from 'date-fns';

export default function FarmerView() {
  const { user } = useAuth();
  const [batches, setBatches] = useState<CoffeeBatch[]>([]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({ weight: '', size: '' });

  useEffect(() => {
    if (user) {
      setBatches(blockchain.getBatches().filter(b => b.farmerId === user.id));
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    // Simulate uploading pictures and receipts
    const mockPictures = ['https://picsum.photos/seed/coffee1/400/300'];
    const mockReceipts = ['https://picsum.photos/seed/receipt1/400/300'];

    blockchain.registerBatch(
      user.id,
      Number(formData.weight),
      formData.size,
      mockPictures,
      mockReceipts
    );

    setBatches(blockchain.getBatches().filter(b => b.farmerId === user.id));
    setIsRegistering(false);
    setFormData({ weight: '', size: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-stone-800">My Harvests</h2>
        <button
          onClick={() => setIsRegistering(!isRegistering)}
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-emerald-700 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
        >
          <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
          Register New Batch
        </button>
      </div>

      {isRegistering && (
        <div className="bg-white shadow sm:rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
              <div>
                <label htmlFor="weight" className="block text-sm font-medium text-stone-700">
                  Weight (kg)
                </label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="weight"
                    id="weight"
                    required
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="shadow-sm focus:ring-amber-500 focus:border-amber-500 block w-full sm:text-sm border-stone-300 rounded-md p-2 border"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="size" className="block text-sm font-medium text-stone-700">
                  Bean Size / Grade
                </label>
                <div className="mt-1">
                  <select
                    id="size"
                    name="size"
                    required
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    className="shadow-sm focus:ring-amber-500 focus:border-amber-500 block w-full sm:text-sm border-stone-300 rounded-md p-2 border"
                  >
                    <option value="">Select a grade</option>
                    <option value="AA">AA (Screen 17/18)</option>
                    <option value="AB">AB (Screen 15/16)</option>
                    <option value="PB">PB (Peaberry)</option>
                    <option value="C">C</option>
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-stone-700">Uploads</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-stone-300 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <Camera className="mx-auto h-12 w-12 text-stone-400" />
                    <div className="flex text-sm text-stone-600 justify-center">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-emerald-700 hover:text-emerald-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-emerald-500"
                      >
                        <span>Upload pictures & receipts</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple />
                      </label>
                    </div>
                    <p className="text-xs text-stone-500">PNG, JPG up to 10MB</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsRegistering(false)}
                className="bg-white py-2 px-4 border border-stone-300 rounded-md shadow-sm text-sm font-medium text-stone-700 hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 mr-3"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-emerald-700 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
              >
                Register to Blockchain
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-stone-200">
          {batches.map((batch) => (
            <li key={batch.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-emerald-700 truncate">
                    {batch.id}
                  </p>
                  <div className="ml-2 flex-shrink-0 flex">
                    <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {batch.status}
                    </p>
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-stone-500">
                      {batch.weight} kg • Grade {batch.size}
                    </p>
                    <p className="mt-2 flex items-center text-sm text-stone-500 sm:mt-0 sm:ml-6">
                      Location: {batch.currentLocation}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-stone-500 sm:mt-0">
                    <p>
                      Registered on {format(new Date(batch.history[0].timestamp), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
          {batches.length === 0 && (
            <li className="px-4 py-8 text-center text-stone-500">
              No batches registered yet.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
