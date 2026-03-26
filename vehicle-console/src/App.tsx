// import { useState } from 'react'
import AlertBanner from './components/AlertBanner'
import Header from './components/Header'
import StatusCard from './components/StatusCard'
import UpdateList from './components/UpdateList'
import InsightsCard from './components/InsightsCard'
import Scheduler from './components/Scheduler'
import SidebarNav from './components/SidebarNav'

import { useMonitoring } from './Features/updates/useMonitoring'
const App = () => {
  const { updates, status } = useMonitoring();

  return (
    <div className="min-h-screen bg-[#080e18] text-white flex">

      {/* sidebarnav */}
      <SidebarNav />

      <main className="flex-1 p-4 md:p-6 overflow-y-auto">

           <Header status={status} />
            {/* Header */}

            {/* AlertBanner */}
            <AlertBanner updates={updates} />

            {/* ── Top Row: StatusCard | InsightsCard | SystemHealth ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 mt-4">
              <StatusCard status={status} />
              <InsightsCard updates={updates} />

            </div>

              {/* ── Middle Row: UpdateList | ChassisBanner ── */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                <UpdateList updates={updates} />

                {/* Scheduler */}
               <Scheduler status={status} />   
              </div>
              
      </main>
    </div>
  );
};

export default App;