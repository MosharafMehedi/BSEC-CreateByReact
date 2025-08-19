import React from "react";
import { RiDashboard3Fill, RiFileListFill } from "react-icons/ri";
import { FaListAlt, FaList } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const activeClass = "bg-blue-600 text-white";
  const inactiveClass = "text-gray-700 hover:bg-gray-100";
  const desktopActiveClass = "bg-blue-700 text-white";
  const desktopInactiveClass = "hover:bg-gray-300";

  return (
    <>
      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="sm:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
          <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-lg transition-transform duration-300">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Menu</h3>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <nav className="p-2 space-y-1">
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-md ${
                    isActive ? activeClass : inactiveClass
                  }`
                }
                onClick={() => setSidebarOpen(false)}
                end
              >
                <RiDashboard3Fill /> Dashboard
              </NavLink>
              <NavLink
                to="/income"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-md ${
                    isActive ? activeClass : inactiveClass
                  }`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <FaListAlt /> Penalty Enforcement
              </NavLink>
              <NavLink
                to="/partial"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-md ${
                    isActive ? activeClass : inactiveClass
                  }`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <FaList /> Partial Payments
              </NavLink>
              <NavLink
                to="/full"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-md ${
                    isActive ? activeClass : inactiveClass
                  }`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <RiFileListFill /> Full Payments
              </NavLink>
              <NavLink
                to="/pending-payment"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-md ${
                    isActive ? activeClass : inactiveClass
                  }`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <FaList /> Pending Payments
              </NavLink>
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden sm:block w-64 min-h-screen bg-white shadow-md rounded-r-md p-2 space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive ? desktopActiveClass : desktopInactiveClass
            }`
          }
          end
        >
          <RiDashboard3Fill /> Dashboard
        </NavLink>
        <NavLink
          to="/income"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive ? desktopActiveClass : desktopInactiveClass
            }`
          }
        >
          <FaListAlt /> Penalty Enforcement List
        </NavLink>
        <NavLink
          to="/partial"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive ? desktopActiveClass : desktopInactiveClass
            }`
          }
        >
          <FaList /> Partial Payment List
        </NavLink>
        <NavLink
          to="/full"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive ? desktopActiveClass : desktopInactiveClass
            }`
          }
        >
          <RiFileListFill /> Full Payment List
        </NavLink>
        <NavLink
          to="/pending-payment"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md ${
              isActive ? desktopActiveClass : desktopInactiveClass
            }`
          }
        >
          <FaList /> Pending Payment List
        </NavLink>
      </div>
    </>
  );
};

export default Sidebar;
