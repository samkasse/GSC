import React from 'react';
import { TrendingUp, ExternalLink, Activity, DollarSign } from 'lucide-react';

export default function MarketPrices() {
  // Simulated market data based on Uganda Coffee Development Authority
  const marketData = [
    { type: 'Screen 18', price: '3.15', trend: '+0.05', status: 'up' },
    { type: 'Screen 15', price: '3.05', trend: '+0.02', status: 'up' },
    { type: 'Screen 12', price: '2.85', trend: '-0.01', status: 'down' },
    { type: 'Robusta Screen 18', price: '2.10', trend: '+0.08', status: 'up' },
    { type: 'Robusta Screen 15', price: '1.95', trend: '+0.04', status: 'up' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-800">Coffee Market Prices</h2>
          <p className="text-sm text-stone-500 mt-1">Indicative prices for Uganda Coffee</p>
        </div>
        <a 
          href="https://ugandacoffee.go.ug" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center px-4 py-2 border border-emerald-700 text-sm font-medium rounded-md text-emerald-700 bg-white hover:bg-emerald-50 transition-colors"
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          Official UCDA Portal
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="bg-white overflow-hidden shadow rounded-lg border border-emerald-100">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-emerald-100 rounded-md p-3">
                <DollarSign className="h-6 w-6 text-emerald-700" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-stone-500 truncate">Avg Arabica Price</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-stone-900">$3.01</div>
                    <div className="ml-2 flex items-baseline text-sm font-semibold text-emerald-600">
                      <TrendingUp className="self-center flex-shrink-0 h-4 w-4 mr-1" aria-hidden="true" />
                      <span className="sr-only">Increased by</span>
                      2.5%
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg border border-amber-100">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-amber-100 rounded-md p-3">
                <Activity className="h-6 w-6 text-amber-700" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-stone-500 truncate">Avg Robusta Price</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-stone-900">$2.02</div>
                    <div className="ml-2 flex items-baseline text-sm font-semibold text-emerald-600">
                      <TrendingUp className="self-center flex-shrink-0 h-4 w-4 mr-1" aria-hidden="true" />
                      <span className="sr-only">Increased by</span>
                      4.1%
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg border border-stone-200">
        <div className="px-4 py-5 sm:px-6 bg-stone-50 border-b border-stone-200">
          <h3 className="text-lg leading-6 font-medium text-stone-900">Current Trading Prices (USD/kg)</h3>
          <p className="mt-1 max-w-2xl text-sm text-stone-500">Updated daily based on global market trends.</p>
        </div>
        <div className="border-t border-stone-200">
          <table className="min-w-full divide-y divide-stone-200">
            <thead className="bg-stone-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Coffee Grade</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Price (USD)</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Trend</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-stone-200">
              {marketData.map((item, idx) => (
                <tr key={idx} className="hover:bg-stone-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-stone-900">{item.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">${item.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-medium ${item.status === 'up' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                      {item.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
