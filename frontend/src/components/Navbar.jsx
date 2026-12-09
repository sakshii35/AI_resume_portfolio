import { useState } from "react";
import { Search, Bell } from "lucide-react";

function Navbar({ candidateProfile, onNavigate }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);

  const searchResults = [];

  const searchObject = (obj, section = "Resume") => {
    if (!obj) return;

    if (Array.isArray(obj)) {
      obj.forEach((item) => searchObject(item, section));
      return;
    }

    if (typeof obj === "object") {
      Object.entries(obj).forEach(([key, value]) => {
        searchObject(value, key.replaceAll("_", " "));
      });
      return;
    }

    if (typeof obj === "string" || typeof obj === "number") {
      if (String(obj).toLowerCase().includes(searchTerm.toLowerCase())) {
        searchResults.push({
          section,
          value: String(obj),
        });
      }
    }
  };

  if (searchTerm.trim() && candidateProfile) {
    searchObject(candidateProfile);
  }

  const handleResultClick = () => {
    onNavigate("My Resume");
    setSearchTerm("");
    setShowResults(false);
  };

  return (
    <header className="h-20 bg-white border-b border-gray-100 px-8 flex items-center justify-end">
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative">
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200 focus-within:border-green-500">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              placeholder="Search resume..."
              className="bg-transparent outline-none text-sm w-40"
            />
          </div>

          {/* Search Results */}
          {showResults && searchTerm.trim() && (
            <div className="absolute right-0 top-14 w-80 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-80 overflow-y-auto">
              {!candidateProfile ? (
                <p className="p-4 text-sm text-gray-500">
                  Upload a resume to search.
                </p>
              ) : searchResults.length > 0 ? (
                searchResults.slice(0, 10).map((item, index) => (
                  <button
                    key={index}
                    onClick={handleResultClick}
                    className="w-full text-left p-3 hover:bg-green-50 border-b border-gray-100"
                  >
                    <p className="text-xs text-green-700 capitalize">
                      {item.section}
                    </p>
                    <p className="text-sm text-gray-700">{item.value}</p>
                  </button>
                ))
              ) : (
                <p className="p-4 text-sm text-gray-500">
                  No matching results found.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Notification */}
        <button className="relative text-gray-600 hover:text-green-600">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-semibold">
            S
          </div>

          <span className="font-medium text-gray-700">Sakshi</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
