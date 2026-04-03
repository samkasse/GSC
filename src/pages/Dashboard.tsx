import React, { useState, useEffect } from 'react';
import { useAuth } from '../lib/AuthContext';
import { blockchain, CoffeeBatch, Block } from '../lib/blockchain';
import { Package, Activity, Users, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
  const { user } = useAuth();
  const [batches, setBatches] = useState<CoffeeBatch[]>([]);
  const [chain, setChain] = useState<Block[]>([]);

  useEffect(() => {
    setBatches(blockchain.getBatches());
    setChain(blockchain.getChain());
  }, []);

  const myBatches = batches.filter(b => b.history.some(h => h.fromUserId === user?.id || h.toUserId === user?.id) || b.farmerId === user?.id);

  const stats = [
    { name: 'Total Batches', value: batches.length, icon: Package },
    { name: 'My Active Batches', value: myBatches.length, icon: Activity },
    { name: 'Network Nodes', value: blockchain.getUsers().length, icon: Users },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((item) => (
          <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <item.icon className="h-6 w-6 text-stone-400" aria-hidden="true" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-stone-500 truncate">{item.name}</dt>
                    <dd>
                      <div className="text-lg font-medium text-stone-900">{item.value}</div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-stone-200">
          <h3 className="text-lg leading-6 font-medium text-stone-900">Recent Activity</h3>
        </div>
        <ul className="divide-y divide-stone-200">
          {chain.slice().reverse().slice(0, 5).map((block) => (
            block.transactions.map((tx) => (
              <li key={tx.id} className="px-4 py-4 sm:px-6 hover:bg-stone-50">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-sm font-medium text-emerald-700 truncate">
                      Batch {tx.batchId}
                    </p>
                    <p className="text-sm text-stone-500">
                      {tx.action} by {blockchain.getUser(tx.fromUserId)?.name}
                    </p>
                  </div>
                  <div className="flex flex-col items-end">
                    <p className="text-sm text-stone-900">
                      {format(new Date(tx.timestamp), 'MMM d, yyyy HH:mm')}
                    </p>
                    <p className="text-xs font-mono text-stone-400 mt-1">
                      TX: {tx.id.substring(0, 12)}...
                    </p>
                  </div>
                </div>
              </li>
            ))
          ))}
          {chain.length === 1 && chain[0].transactions.length === 0 && (
            <li className="px-4 py-8 text-center text-stone-500">
              No transactions yet. Genesis block created.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
