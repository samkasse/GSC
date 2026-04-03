import React, { useState, useEffect } from 'react';
import { useAuth } from '../lib/AuthContext';
import { blockchain, CoffeeBatch } from '../lib/blockchain';
import { format } from 'date-fns';
import { CheckCircle, Truck } from 'lucide-react';

export default function ProcessorView() {
  const { user } = useAuth();
  const [batches, setBatches] = useState<CoffeeBatch[]>([]);

  useEffect(() => {
    // Processors can see harvested batches and batches they are processing
    setBatches(blockchain.getBatches().filter(b => 
      b.status === 'HARVESTED' || 
      b.status === 'PROCESSING' || 
      b.status === 'PROCESSED'
    ));
  }, []);

  const handleAction = (batchId: string, action: string) => {
    if (!user) return;

    if (action === 'RECEIVE') {
      blockchain.updateBatchStatus(batchId, user.id, 'PROCESSING', 'RECEIVED_FOR_PROCESSING');
    } else if (action === 'COMPLETE') {
      blockchain.updateBatchStatus(batchId, user.id, 'PROCESSED', 'PROCESSING_COMPLETED', { yield: '80%' });
    } else if (action === 'SHIP') {
      // Find warehouse user
      const warehouse = blockchain.getUsers().find(u => u.role === 'WAREHOUSE');
      if (warehouse) {
        blockchain.transferBatch(batchId, user.id, warehouse.id);
      }
    }

    setBatches(blockchain.getBatches().filter(b => 
      b.status === 'HARVESTED' || 
      b.status === 'PROCESSING' || 
      b.status === 'PROCESSED'
    ));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-stone-800">Processing Center - {user?.location}</h2>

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
                      From: {blockchain.getUser(batch.farmerId)?.name}
                    </p>
                  </div>
                  <div className="ml-2 flex-shrink-0 flex items-center space-x-4">
                    <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {batch.status}
                    </p>
                    
                    {batch.status === 'HARVESTED' && (
                      <button
                        onClick={() => handleAction(batch.id, 'RECEIVE')}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-emerald-700 hover:bg-emerald-800"
                      >
                        Receive Batch
                      </button>
                    )}
                    
                    {batch.status === 'PROCESSING' && (
                      <button
                        onClick={() => handleAction(batch.id, 'COMPLETE')}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Complete Processing
                      </button>
                    )}

                    {batch.status === 'PROCESSED' && (
                      <button
                        onClick={() => handleAction(batch.id, 'SHIP')}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-stone-600 hover:bg-stone-700"
                      >
                        <Truck className="w-4 h-4 mr-1" />
                        Ship to Warehouse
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
              No batches available for processing.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
