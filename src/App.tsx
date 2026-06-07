/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import FAB from './components/FAB';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <InfoSection />
      </main>
      <Footer />
      <FAB />
    </div>
  );
}

