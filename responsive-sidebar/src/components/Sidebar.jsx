import { useState } from "react";
import { Link } from "react-router-dom";

function Sidebar({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-slate-900 text-white transition-all duration-300 overflow-hidden ${isOpen ? "w-64" : "w-16"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          {isOpen && (
            <h1 className="text-2xl font-bold whitespace-nowrap">Dashboard</h1>
          )}

          {/* Toggle Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
            {isOpen ? "x" : "☰"}
          </button>
        </div>

        {/* Navigation */}
        {isOpen && (
          <nav className="flex flex-col gap-4 p-3 mt-4">
            <Link to="/" className="hover:bg-slate-700 p-3 rounded-lg">
              Home
            </Link>

            <Link to="#" className="hover:bg-slate-700 p-3 rounded-lg">
              About
            </Link>

            <Link to="#" className="hover:bg-slate-700 p-3 rounded-lg">
              Contact
            </Link>

            <Link to="#" className="hover:bg-slate-700 p-3 rounded-lg">
              Settings
            </Link>
          </nav>
        )}
      </aside>

      {/* Main Page Content */}
      <main className="min-h-screen ml-[64px] w-[calc(100%-64px)]">
        {children}
      </main>
    </div>
  );
}

export default Sidebar;
