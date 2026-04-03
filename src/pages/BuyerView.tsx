import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';
import { blockchain, CoffeeBatch } from '../lib/blockchain';
import { format } from 'date-fns';
import { CreditCard, Check, Loader2 } from 'lucide-react';

export default function BuyerView() {
  const { user } = useAuth();
  const [batches, setBatches] = useState<CoffeeBatch[]>([]);
  const [purchased, setPurchased] = useState<string[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const loadBatches = () => {
      setBatches(blockchain.getBatches().filter(b => 
        b.status === 'LISTED_FOR_SALE' || 
        b.history.some(h => h.action === 'PURCHASED' && h.fromUserId === user?.id)
      ));
    };
    loadBatches();

    const sessionId = searchParams.get('session_id');
    const batchId = searchParams.get('batch');
    const canceled = searchParams.get('canceled');

    if (canceled) {
      alert('Payment was canceled.');
      searchParams.delete('canceled');
      setSearchParams(searchParams);
    } else if (sessionId && batchId && user) {
      verifyPayment(sessionId, batchId);
    }
  }, [user, searchParams]);

  const verifyPayment = async (sessionId: string, batchId: string) => {
    setIsProcessing(true);
    try {
      const response = await fetch(`/api/verify-checkout-session?session_id=${sessionId}`);
      const data = await response.json();
      
      if (data.payment_status === 'paid') {
        const batch = blockchain.getBatch(batchId);
        const alreadyPurchased = batch?.history.some(h => h.action === 'PURCHASED' && h.details?.stripeSessionId === sessionId);
        
        if (!alreadyPurchased) {
          blockchain.updateBatchStatus(batchId, user!.id, 'SOLD', 'PURCHASED', { 
            paymentMethod: 'Stripe', 
            amount: 500,
            paymentStatus: 'COMPLETED',
            stripeSessionId: sessionId
          });
          setPurchased(prev => [...prev, batchId]);
        }
        alert('Payment successful! You now own this batch.');
      } else {
        alert('Payment not completed.');
      }
    } catch (error) {
      console.error('Error verifying payment:', error);
      alert('Failed to verify payment.');
    } finally {
      setIsProcessing(false);
      searchParams.delete('session_id');
      searchParams.delete('batch');
      setSearchParams(searchParams);
      setBatches(blockchain.getBatches().filter(b => 
        b.status === 'LISTED_FOR_SALE' || 
        b.history.some(h => h.action === 'PURCHASED' && h.fromUserId === user?.id)
      ));
    }
  };

  const handlePurchase = async (batchId: string) => {
    if (!user) return;
    setIsProcessing(true);

    try {
      const appUrl = window.location.origin;
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ batchId, price: 500, appUrl })
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else if (data.error) {
        alert(`Error: ${data.error}`);
        setIsProcessing(false);
      }
    } catch (error) {
      console.error('Error initiating checkout:', error);
      alert('Failed to initiate checkout.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-stone-800">Global Marketplace</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {batches.map((batch) => {
          const isPurchased = batch.status === 'SOLD' && batch.history.some(h => h.action === 'PURCHASED' && h.fromUserId === user?.id);
          
          return (
            <div key={batch.id} className="bg-white overflow-hidden shadow rounded-lg border border-stone-200">
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-stone-900 truncate">
                    {batch.id}
                  </h3>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${isPurchased ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {isPurchased ? 'Owned' : 'For Sale'}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm text-stone-600 mb-6">
                  <p><span className="font-medium">Origin:</span> Kanungu, Uganda</p>
                  <p><span className="font-medium">Grade:</span> {batch.size}</p>
                  <p><span className="font-medium">Weight:</span> {batch.weight} kg</p>
                  <p><span className="font-medium">Price:</span> $500.00 USD</p>
                </div>

                {isPurchased ? (
                  <div className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-emerald-700 bg-emerald-50">
                    <Check className="w-4 h-4 mr-2" />
                    Purchased Successfully
                  </div>
                ) : (
                  <button
                    onClick={() => handlePurchase(batch.id)}
                    disabled={isProcessing}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-700 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <CreditCard className="w-4 h-4 mr-2" />
                    )}
                    {isProcessing ? 'Processing...' : 'Buy Now'}
                  </button>
                )}
              </div>
              <div className="bg-stone-50 px-5 py-3 border-t border-stone-200">
                <div className="text-xs text-stone-500">
                  <span className="font-medium">Blockchain Verified:</span> {batch.history.length} transactions
                </div>
              </div>
            </div>
          );
        })}
        {batches.length === 0 && (
          <div className="col-span-full text-center py-12 text-stone-500 bg-white rounded-lg border border-stone-200 border-dashed">
            No coffee batches currently available on the market.
          </div>
        )}
      </div>
    </div>
  );
}
