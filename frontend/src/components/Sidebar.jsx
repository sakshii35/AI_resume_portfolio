import {
  LayoutDashboard,
  FileText,
  MessageCircle,
  Target,
  History,
  Settings,
  HelpCircle,
  LogOut,
  Sparkles,
} from "lucide-react";

function Sidebar({ activePage = "Dashboard", onNavigate = () => {} }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Resume", icon: FileText },
    { name: "AI Assistant", icon: MessageCircle },
    { name: "JD Matcher", icon: Target },
    { name: "Chat History", icon: History },
  ];

  return (
    <aside className="w-64 min-h-screen bg-green-50 border-r border-green-100 flex flex-col p-5">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-green-600 p-2 rounded-xl">
          <Sparkles className="text-white" size={25} />
        </div>

        <h1 className="text-xl font-bold text-gray-900">
          AI Resume
          <span className="block text-green-700">Portfolio</span>
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              onClick={() => onNavigate(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                isActive
                  ? "bg-green-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-green-100 hover:text-green-700"
              }`}
            >
              <Icon size={20} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t border-green-200 pt-5 space-y-2">
        <button
          onClick={() => onNavigate("Settings")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-700 transition"
        >
          <Settings size={20} />
          Settings
        </button>

        <button
          onClick={() => onNavigate("Help")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-700 transition"
        >
          <HelpCircle size={20} />
          Help
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
