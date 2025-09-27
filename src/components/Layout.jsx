import React from "react";
import { Link } from "react-router-dom";

// Removed props: searchValue, setSearchValue, selectedTag, setSelectedTag, allTags
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header: Darker, sharper shadow, flex layout */}
      <header className="bg-gray-800 text-white p-4 shadow-xl flex justify-between items-center sticky top-0 z-10">
        
        {/* Left Section: Logo & Navigation (Occupies the space) */}
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-extrabold text-blue-400 tracking-wider">NoteStack</h1>
          <nav className="space-x-4 hidden sm:block">
            <Link 
              to="/" 
              className="text-gray-300 hover:text-blue-300 transition duration-200 font-medium"
            >
              Notes
            </Link>
            <Link 
              to="/archive" 
              className="text-gray-300 hover:text-blue-300 transition duration-200 font-medium"
            >
              Archive
            </Link>
            <Link 
              to="/trash" 
              className="text-gray-300 hover:text-blue-300 transition duration-200 font-medium"
            >
              Trash
            </Link>
          </nav>
        </div>

        {/* Right Section: Now empty */}
        <div className="w-auto">
          {/* Tag filter dropdown has been removed */}
        </div>
      </header>

      {/* Main content */}
      <main className="p-4 sm:p-6">{children}</main>
    </div>
  );
};

export default Layout;