import { useState } from "react";

import {
  FileText,
  MessageCircle,
  Target,
  History,
  ArrowRight,
  Sparkles,
  User,
  GraduationCap,
  CheckCircle,
  Upload,
  Trash2,
  FileUp,
  Send,
  Mail,
  Phone,
} from "lucide-react";

import { uploadResume } from "../services/api";

function Dashboard({ onCandidateUploaded, candidateProfile, candidateId }) {
  // Resume upload states
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [uploadStatus, setUploadStatus] = useState("");

  // Handle file selection
  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    setMessage("");
    setUploadStatus("");

    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!validTypes.includes(file.type)) {
      setMessage("Please select a PDF or DOCX file.");
      setUploadStatus("error");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("File size must be less than 5 MB.");
      setUploadStatus("error");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    setLoading(true);

    try {
      const result = await uploadResume(file, candidateId);
      onCandidateUploaded({
        candidateId: result.candidate_id,
        candidateProfile: result.candidate_profile,
      });

      console.log("Candidate Profile:", result.candidate_profile);
      console.log("Candidate ID:", result.candidate_id);

      setMessage("Resume uploaded successfully!");
      setUploadStatus("success");
    } catch (error) {
      setMessage(error.message || "Resume upload failed.");
      setUploadStatus("error");
    } finally {
      setLoading(false);
      event.target.value = "";
    }
  };
  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();

    const file = event.dataTransfer.files[0];
    handleFileChange(file);
  };

  // Remove selected file
  const removeFile = () => {
    setSelectedFile(null);
    setMessage("");
    setUploadStatus("");
  };

  // Upload resume to FastAPI
  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Please choose your resume first.");
      setUploadStatus("error");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const result = await uploadResume(selectedFile, candidateId);

      console.log("Upload result:", result);

      onCandidateUploaded({
        candidateId: result.candidate_id,
        candidateProfile: result.candidate_profile,
      });

      setMessage(result.message || "Resume uploaded successfully!");
      setUploadStatus("success");
    } catch (error) {
      setMessage(error.message || "Resume upload failed.");
      setUploadStatus("error");
    } finally {
      setLoading(false);
    }
  };

  // Dashboard feature cards
  const features = [
    {
      title: "Resume Profile",
      description: "Upload and manage your resume and personal details.",
      icon: FileText,
    },
    {
      title: "AI Assistant",
      description: "Chat with an AI that understands your resume and projects.",
      icon: MessageCircle,
    },
    {
      title: "JD Matching",
      description: "Check how well your profile matches a job description.",
      icon: Target,
    },
    {
      title: "Chat History",
      description: "View and continue your previous conversations.",
      icon: History,
    },
  ];

  const skills = ["Java", "Python", "React", "SQL", "MongoDB"];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}

      <section className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles size={16} />
            Welcome Back!
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Your AI-powered Resume Portfolio
          </h1>

          <p className="text-gray-500 mt-2">
            Upload your resume, chat with your AI assistant, and find the right
            job matches.
          </p>
        </div>

        {/* Upload Button */}
        <div className="flex flex-col items-start gap-2">
          <input
            type="file"
            id="resumeUpload"
            accept=".pdf,.docx"
            className="hidden"
            onChange={handleFileChange}
          />

          <label
            htmlFor="resumeUpload"
            className="cursor-pointer flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
          >
            <Upload size={19} />
            Upload Resume
          </label>

          {selectedFile && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FileText size={17} className="text-green-600" />
              <span className="max-w-48 truncate">{selectedFile.name}</span>
              {loading && <span className="text-green-700">Uploading...</span>}
            </div>
          )}

          {message && (
            <p
              className={`text-sm ${
                uploadStatus === "success" ? "text-green-700" : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </section>

      {/* Dynamic Candidate Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <User size={32} className="text-green-700" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-800">
              {candidateProfile?.name || "Candidate Name"}
            </h2>

            <p className="text-gray-500 text-sm">
              {candidateProfile?.title || "Upload your resume"}
            </p>

            {selectedFile && (
              <p className="text-xs text-green-700 mt-1">
                <FileText size={13} className="inline mr-1" />
                {selectedFile.name}
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4 space-y-4">
          {/* Education */}
          <div className="flex items-center gap-3 text-gray-600">
            <GraduationCap size={20} className="text-green-600" />
            <span className="text-sm">
              {candidateProfile?.education?.[0]?.degree ||
                "Education not available"}
            </span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 text-gray-600">
            <Mail size={19} className="text-green-600" />
            <span className="text-sm">
              {candidateProfile?.contact_info?.email || "Email not available"}
            </span>
          </div>

          {/* Contact Number */}
          <div className="flex items-center gap-3 text-gray-600">
            <Phone size={19} className="text-green-600" />
            <span className="text-sm">
              {candidateProfile?.contact_info?.phone || "Contact not available"}
            </span>
          </div>

          {/* Resume Status */}
          <div className="flex items-center gap-3 text-gray-600">
            <FileText size={20} className="text-green-600" />
            <span className="text-sm">Resume Profile</span>

            <span className="ml-auto text-green-700 text-sm font-medium">
              {candidateProfile ? "Available" : "Not uploaded"}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Skills Overview */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Skills Overview
        </h2>

        <div className="flex flex-wrap gap-3">
          {candidateProfile?.skills?.length > 0 ? (
            candidateProfile.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-green-50 text-green-700 border border-green-100 px-4 py-2 rounded-lg text-sm font-medium"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm text-gray-400">
              Upload your resume to see your skills.
            </p>
          )}
        </div>

        <p className="text-sm text-gray-400 mt-6">
          Skills extracted from your uploaded resume.
        </p>
      </div>

      {/* Explore Features */}
      <section>
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Explore Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-green-100 text-green-700 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={25} />
                </div>

                <h3 className="text-lg font-semibold text-gray-800">
                  {feature.title}
                </h3>

                <p className="text-sm text-gray-500 mt-2 leading-6">
                  {feature.description}
                </p>

                <div className="flex items-center gap-2 text-green-700 font-medium text-sm mt-5">
                  Explore
                  <ArrowRight size={17} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Profile Completion */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Profile Completion
        </h2>

        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Profile progress</span>
          <span className="text-green-700 font-semibold">80%</span>
        </div>

        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full w-4/5 bg-green-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {["Resume Uploaded", "Profile Created", "Skills Extracted"].map(
            (item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <CheckCircle size={18} className="text-green-600" />
                {item}
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
