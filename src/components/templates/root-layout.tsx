import { ReactNode } from 'react';
import Navbar from '../organisms/navbar';
import Footer from '../organisms/footer';

export default function RootLayoutProvider({ children }: { children: ReactNode }) {
  return (
    <main className="w-full min-h-screen flex flex-col">
      <Navbar />
      {children}
      <Footer />
    </main>
  );
}
