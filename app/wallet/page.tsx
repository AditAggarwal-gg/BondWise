"use client";
import { Bond } from '@/types/bond';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useWallet } from '@/contexts/WalletContext';

interface Holding {
  bond: Bond;
  units: number;
}

interface Wallet {
  balance: number;
  holdings: Holding[];
}

const initialWallet: Wallet = {
  balance: 100000, // Initial demo balance
  holdings: [],
};

export default function WalletPage() {
  const { wallet } = useWallet();

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Wallet</h1>
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="text-lg font-semibold">Balance</div>
  <div className="text-3xl text-blue-600 font-bold">₹{wallet.balance.toLocaleString('en-IN')}</div>
      </div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Bond Holdings</h2>
        {wallet.holdings.length === 0 ? (
          <div className="text-gray-500">No bonds held yet.</div>
        ) : (
          <table className="w-full border rounded-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">ISIN</th>
                <th className="p-2 text-left">Issuer</th>
                <th className="p-2 text-left">Units</th>
                <th className="p-2 text-left">Current Price</th>
              </tr>
            </thead>
            <tbody>
              {wallet.holdings.map((h) => (
                <tr key={h.bond.isin}>
                  <td className="p-2">{h.bond.isin}</td>
                  <td className="p-2">{h.bond.issuer}</td>
                  <td className="p-2">{h.units}</td>
                  <td className="p-2">₹{h.bond.currentPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <Link href="/marketplace" className="text-blue-600 hover:underline">Back to Marketplace</Link>
    </div>
  );
}
