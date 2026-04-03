import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { blockchain, Block, CoffeeBatch } from '../lib/blockchain';
import { format } from 'date-fns';
import { Search, Link as LinkIcon, Box, ArrowRight, QrCode } from 'lucide-react';

export default function Explorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [chain, setChain] = useState<Block[]>([]);
  const [batches, setBatches] = useState<CoffeeBatch[]>([]);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('batch') || '');
  const [selectedBatch, setSelectedBatch] = useState<CoffeeBatch | null>(null);

  useEffect(() => {
    const currentChain = blockchain.getChain();
    const currentBatches = blockchain.getBatches();
    setChain(currentChain);
    setBatches(currentBatches);

    const batchIdFromUrl = searchParams.get('batch');
    if (batchIdFromUrl) {
      const found = currentBatches.find(b => b.id.toLowerCase() === batchIdFromUrl.toLowerCase());
      if (found) {
        setSelectedBatch(found);
      }
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm) {
      setSearchParams({ batch: searchTerm });
    } else {
      setSearchParams({});
      setSelectedBatch(null);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchParams({});
    setSelectedBatch(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-stone-800">Blockchain Explorer</h2>
        
        <form onSubmit={handleSearch} className="flex">
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-stone-400" />
            </div>
            <input
              type="text"
              className="focus:ring-amber-500 focus:border-amber-500 block w-full pl-10 sm:text-sm border-stone-300 rounded-l-md p-2 border"
              placeholder="Search Batch ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="-ml-px relative inline-flex items-center space-x-2 px-4 py-2 border border-stone-300 text-sm font-medium rounded-r-md text-stone-700 bg-stone-50 hover:bg-stone-100 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
          >
            Search
          </button>
        </form>
      </div>

      {selectedBatch ? (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-stone-200 flex justify-between items-center">
            <div>
              <h3 className="text-lg leading-6 font-medium text-stone-900">
                Batch Details: {selectedBatch.id}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-stone-500">
                Complete provenance and transaction history.
              </p>
            </div>
            <button onClick={clearSearch} className="text-sm text-emerald-700 hover:text-emerald-600">
              Clear Search
            </button>
          </div>
          <div className="px-4 py-5 sm:p-0">
            <dl className="sm:divide-y sm:divide-stone-200">
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-stone-500">Current Status</dt>
                <dd className="mt-1 text-sm text-stone-900 sm:mt-0 sm:col-span-2">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    {selectedBatch.status}
                  </span>
                </dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-stone-500">Origin</dt>
                <dd className="mt-1 text-sm text-stone-900 sm:mt-0 sm:col-span-2">Kanungu, Uganda</dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-stone-500">Specifications</dt>
                <dd className="mt-1 text-sm text-stone-900 sm:mt-0 sm:col-span-2">
                  {selectedBatch.weight} kg, Grade {selectedBatch.size}
                </dd>
              </div>
              <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-stone-500">QR Code</dt>
                <dd className="mt-1 text-sm text-stone-900 sm:mt-0 sm:col-span-2">
                  <div className="bg-white p-2 inline-block border border-stone-200 rounded-lg">
                    <QRCode 
                      value={`${window.location.origin}/explorer?batch=${selectedBatch.id}`} 
                      size={128} 
                    />
                  </div>
                  <p className="text-xs text-stone-500 mt-2">Scan to view this batch's provenance</p>
                </dd>
              </div>
            </dl>
          </div>
          <div className="border-t border-stone-200 px-4 py-5 sm:px-6">
            <h4 className="text-md font-medium text-stone-900 mb-4">Transaction History</h4>
            <div className="flow-root">
              <ul className="-mb-8">
                {selectedBatch.history.map((tx, txIdx) => (
                  <li key={tx.id}>
                    <div className="relative pb-8">
                      {txIdx !== selectedBatch.history.length - 1 ? (
                        <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-stone-200" aria-hidden="true" />
                      ) : null}
                      <div className="relative flex space-x-3">
                        <div>
                          <span className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center ring-8 ring-white">
                            <LinkIcon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                          <div>
                            <p className="text-sm text-stone-500">
                              <span className="font-medium text-stone-900">{tx.action}</span> by{' '}
                              <span className="font-medium text-stone-900">{blockchain.getUser(tx.fromUserId)?.name}</span>
                            </p>
                            <p className="text-xs font-mono text-stone-400 mt-1">TX Hash: {tx.id}</p>
                            {tx.details?.paymentStatus === 'COMPLETED' && (
                              <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Payment: {tx.details.paymentMethod} - ${tx.details.amount}
                              </div>
                            )}
                          </div>
                          <div className="text-right text-sm whitespace-nowrap text-stone-500">
                            <time dateTime={new Date(tx.timestamp).toISOString()}>
                              {format(new Date(tx.timestamp), 'MMM d, yyyy HH:mm')}
                            </time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <div className="px-4 py-5 sm:px-6 border-b border-stone-200">
            <h3 className="text-lg leading-6 font-medium text-stone-900">Latest Blocks</h3>
          </div>
          <ul className="divide-y divide-stone-200">
            {chain.slice().reverse().map((block) => (
              <li key={block.hash}>
                <div className="px-4 py-4 sm:px-6 hover:bg-stone-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Box className="h-6 w-6 text-stone-400 mr-3" />
                      <div className="flex flex-col">
                        <p className="text-sm font-medium text-emerald-700 truncate">
                          Block #{block.index}
                        </p>
                        <p className="text-xs font-mono text-stone-500 mt-1">
                          Hash: {block.hash.substring(0, 20)}...
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <p className="text-sm text-stone-900">
                        {block.transactions.length} Transactions
                      </p>
                      <p className="text-xs text-stone-500 mt-1">
                        {format(new Date(block.timestamp), 'MMM d, yyyy HH:mm:ss')}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
