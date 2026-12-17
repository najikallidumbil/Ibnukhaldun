import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-ivory-warm text-brown-dark dark:bg-night-bg dark:text-ivory-warm">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
