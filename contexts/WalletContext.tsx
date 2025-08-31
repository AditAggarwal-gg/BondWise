"use client";
import React, { createContext, useContext, useState } from 'react';
import { Bond } from '@/types/bond';

interface Holding {
  bond: Bond;
  units: number;
}

interface Wallet {
  balance: number;
  holdings: Holding[];
}

interface WalletContextType {
  wallet: Wallet;
  buyBond: (bond: Bond, units: number) => void;
  sellBond: (bond: Bond, units: number) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

const initialWallet: Wallet = {
  balance: 100000,
  holdings: [],
};

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wallet, setWallet] = useState<Wallet>(initialWallet);

  const buyBond = (bond: Bond, units: number) => {
    const cost = bond.currentPrice * units;
    if (wallet.balance < cost) return;
    setWallet((prev) => {
      const existing = prev.holdings.find(h => h.bond.isin === bond.isin);
      let newHoldings;
      if (existing) {
        newHoldings = prev.holdings.map(h => h.bond.isin === bond.isin ? { ...h, units: h.units + units } : h);
      } else {
        newHoldings = [...prev.holdings, { bond, units }];
      }
      return {
        balance: prev.balance - cost,
        holdings: newHoldings,
      };
    });
  };

  const sellBond = (bond: Bond, units: number) => {
    setWallet((prev) => {
      const existing = prev.holdings.find(h => h.bond.isin === bond.isin);
      if (!existing || existing.units < units) return prev;
      const newHoldings = existing.units === units
        ? prev.holdings.filter(h => h.bond.isin !== bond.isin)
        : prev.holdings.map(h => h.bond.isin === bond.isin ? { ...h, units: h.units - units } : h);
      return {
        balance: prev.balance + bond.currentPrice * units,
        holdings: newHoldings,
      };
    });
  };

  return (
    <WalletContext.Provider value={{ wallet, buyBond, sellBond }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}
