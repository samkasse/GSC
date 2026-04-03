import React, { useState, useEffect } from 'react';
import { useAuth } from '../lib/AuthContext';
import { blockchain, CoffeeBatch } from '../lib/blockchain';
import { format } from 'date-fns';
import { PackageCheck, ShoppingCart } from 'lucide-react';

export default function WarehouseView() {
  const { user } = useAuth();
  const [batches, setBatches] = useState<CoffeeBatch[]>([]);

  useEffect(() => {
    // Warehouse sees batches in transit to them or stored
    setBatches(blockchain.getBatches().filter(b => 
      b.currentLocation.includes('Transit to Kampala') || 
      b.status === 'STORED' ||
      b.status === 'PACKAGED'
    ));
  }, []);

  const handleAction = (batchId: string, action: string) => {
    if (!user) return;

    if (action === 'RECEIVE') {
      blockchain.updateBatchStatus(batchId, user.id, 'STORED', 'RECEIVED_AT_WAREHOUSE');
    } else if (action === 'PACKAGE') {
      blockchain.updateBatchStatus(batchId, user.id, 'PACKAGED', 'PACKAGED_FOR_SALE', { units: 100 });
    } else if (action === 'LIST_SALE') {
      blockchain.updateBatchStatus(batchId, user.id, 'LISTED_FOR_SALE', 'LISTED_ON_MARKETPLACE', { price: 500 });
    }

    setBatches(blockchain.getBatches().filter(b => 
      b.currentLocation.includes('Transit to Kampala') || 
      b.status === 'STORED' ||
      b.status === 'PACKAGED'
    ));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-stone-800">Warehouse & Inventory - {user?.location}</h2>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-stone-200">
          {batches.map((batch) => (
            <li key={batch.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-medium text-emerald-700 truncate">
                      {batch.id}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">
                      Current Location: {batch.currentLocation}
                    </p>
                  </div>
                  <div className="ml-2 flex-shrink-0 flex items-center space-x-4">
                    <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                      {batch.status}
                    </p>
                    
                    {batch.currentLocation.includes('Transit') && (
                      <button
                        onClick={() => handleAction(batch.id, 'RECEIVE')}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-emerald-700 hover:bg-emerald-800"
                      >
                        Receive Shipment
                      </button>
                    )}
                    
                    {batch.status === 'STORED' && (
                      <button
                        onClick={() => handleAction(batch.id, 'PACKAGE')}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                      >
                        <PackageCheck className="w-4 h-4 mr-1" />
                        Package
                      </button>
                    )}

                    {batch.status === 'PACKAGED' && (
                      <button
                        onClick={() => handleAction(batch.id, 'LIST_SALE')}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700"
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        List for Sale
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                  <div className="sm:flex">
                    <p className="flex items-center text-sm text-stone-500">
                      {batch.weight} kg • Grade {batch.size}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center text-sm text-stone-500 sm:mt-0">
                    <p>
                      Last updated: {format(new Date(batch.history[batch.history.length - 1].timestamp), 'MMM d, HH:mm')}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
          {batches.length === 0 && (
            <li className="px-4 py-8 text-center text-stone-500">
              No inventory available.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
