/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import StatBanner from './components/StatBanner';
import LeftColumn from './components/LeftColumn';
import MiddleColumn from './components/MiddleColumn';
import RightColumn from './components/RightColumn';
import { CareerAndPersonality, ExitAndService } from './components/BottomSections';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] font-sans overflow-x-hidden">
      <Header />
      <StatBanner />
      
      <main className="max-w-7xl mx-auto px-6 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          <div className="col-span-1">
            <LeftColumn />
          </div>
          <div className="col-span-1">
            <MiddleColumn />
          </div>
          <div className="col-span-1">
            <RightColumn />
          </div>
        </div>

        <CareerAndPersonality />
        <ExitAndService />

        <footer className="text-center text-gray-400 text-sm mt-8">
          人力挚友 &nbsp;&nbsp; 持续在线
        </footer>
      </main>
    </div>
  );
}
