import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import TicketList from "./components/TicketList";
import AddTicket from "./components/AddTicket";
import Sidebar from "./components/Sidebar";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  return (
    <div className="d-flex">
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

      {/* MAIN CONTENT */}
      <main className="flex-grow-1 p-3">
        {/* Mobile toggle button */}
        <button
          className="btn btn-primary d-md-none mb-3 w-screen overflow-x-hidden"
          onClick={toggleSidebar}
        >
          <i className="bi bi-list"></i>
        </button>

        <Routes>
          <Route path="/" element={<TicketList />} />
          <Route path="/add-ticket" element={<AddTicket />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
