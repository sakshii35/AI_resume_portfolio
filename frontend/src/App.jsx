import { useState, useEffect } from "react";
import { getCandidate } from "./services/api";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import Resume from "./pages/Resume";
import JDMatcher from "./pages/JDMatcher";
import ChatHistory from "./pages/ChatHistory";
import Settings from "./pages/Settings";
import Help from "./pages/Help";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [candidateData, setCandidateData] = useState({
    candidateId: null,
    candidateProfile: null,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const candidateId = params.get("candidate");

    if (!candidateId) return;

    const loadCandidate = async () => {
      try {
        const result = await getCandidate(candidateId);

        setCandidateData({
          candidateId: result.candidate_id,
          candidateProfile: result.candidate_profile,
        });
      } catch (error) {
        console.error("Failed to load candidate:", error);
      }
    };

    loadCandidate();
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <Dashboard
            onCandidateUploaded={setCandidateData}
            candidateProfile={candidateData.candidateProfile}
            candidateId={candidateData.candidateId}
          />
        );

      case "AI Assistant":
        return <Chat candidateId={candidateData.candidateId} />;

      case "JD Matcher":
        return <JDMatcher candidateId={candidateData.candidateId} />;

      case "Chat History":
        return <ChatHistory candidateId={candidateData.candidateId} />;

      case "My Resume":
        return <Resume candidateProfile={candidateData.candidateProfile} />;

      case "Settings":
        return <Settings />;

      case "Help":
        return <Help />;

      default:
        return (
          <div className="bg-white rounded-2xl p-8 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800">
              {activePage}
            </h2>
            <p className="text-gray-500 mt-2">
              This feature will be implemented soon.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          candidateProfile={candidateData.candidateProfile}
          onNavigate={setActivePage}
        />

        <main className="flex-1 p-8">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
