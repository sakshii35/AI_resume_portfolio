import {
  FileUp,
  MessageCircle,
  BriefcaseBusiness,
  History,
  Mail,
  CircleHelp,
} from "lucide-react";

function Help() {
  const helpItems = [
    {
      icon: FileUp,
      title: "Upload Your Resume",
      description:
        "Go to Dashboard and upload your resume in PDF or DOCX format. Your profile will be generated automatically.",
    },
    {
      icon: MessageCircle,
      title: "AI Assistant",
      description:
        "Ask questions about your skills, education, experience, and projects. The AI answers using your resume.",
    },
    {
      icon: BriefcaseBusiness,
      title: "JD Matcher",
      description:
        "Paste a job description to check your resume match percentage, matched skills, and missing skills.",
    },
    {
      icon: History,
      title: "Chat History",
      description:
        "View your previously saved conversations with the AI Assistant.",
    },
  ];

  return (
    <div className="min-h-full bg-gray-50">
      <h1 className="text-2xl font-bold text-gray-800">Help & Support</h1>
      <p className="text-gray-500 mt-1">
        Find answers and learn how to use AI Resume Portfolio.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
        {helpItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-gray-100"
            >
              <div className="w-11 h-11 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <Icon size={22} />
              </div>

              <h2 className="font-semibold text-gray-800 mt-4">{item.title}</h2>

              <p className="text-sm text-gray-500 mt-2 leading-6">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 mt-6">
        <div className="flex items-center gap-3">
          <CircleHelp className="text-green-600" size={24} />
          <h2 className="font-semibold text-gray-800">Still need help?</h2>
        </div>

        <p className="text-sm text-gray-500 mt-3">
          For technical issues or questions, contact our support team.
        </p>

        <a
          href="mailto:support@airesumeportfolio.com"
          className="inline-flex items-center gap-2 mt-4 text-green-700 font-medium text-sm hover:underline"
        >
          <Mail size={17} />
          Contact Support
        </a>
      </div>
    </div>
  );
}

export default Help;
