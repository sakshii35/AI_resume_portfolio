import { useState } from "react";
import { Target, Sparkles, LoaderCircle } from "lucide-react";

function JDMatcher({ candidateId }) {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!candidateId) {
      setError("Please upload your resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/match-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidate_id: candidateId,
          job_description: jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "JD matching failed");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderList = (items) => {
    if (!items || items.length === 0)
      return <p className="text-gray-400 text-sm">Not available</p>;

    return (
      <ul className="list-disc pl-5 space-y-2 text-gray-600">
        {items.map((item, index) => (
          <li key={index}>
            {typeof item === "object"
              ? Object.values(item).filter(Boolean).join(" - ")
              : item}
          </li>
        ))}
      </ul>
    );
  };

  const ResultCard = ({ title, value }) => (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-4">{title}</h3>
      {renderList(value)}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">JD Matcher</h1>
        <p className="text-gray-500 mt-2">
          Compare your resume with a job description using AI.
        </p>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <label className="font-semibold text-gray-800 block mb-3">
          Paste Job Description
        </label>

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the complete job description here..."
          rows={9}
          className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-green-500 resize-y"
        />

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-4 flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle className="animate-spin" size={20} />
          ) : (
            <Sparkles size={20} />
          )}
          {loading ? "Analyzing..." : "Analyze Job Match"}
        </button>

        {error && (
          <p className="text-red-600 bg-red-50 p-3 rounded-lg mt-4 text-sm">
            {error}
          </p>
        )}
      </div>

      {result && (
        <>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <Target className="text-green-600" size={25} />
              <h2 className="text-xl font-bold text-gray-800">
                Match Analysis
              </h2>
            </div>

            <p className="text-4xl font-bold text-green-700">
              {result.match_percentage}%
            </p>
            <p className="text-gray-500 text-sm mt-1">Resume Match Score</p>

            <div className="w-full bg-gray-100 rounded-full h-3 mt-5">
              <div
                className="bg-green-600 h-3 rounded-full"
                style={{
                  width: `${Math.min(100, Math.max(0, Number(result.match_percentage) || 0))}%`,
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <ResultCard title="Matched Skills" value={result.matched_skills} />
            <ResultCard title="Missing Skills" value={result.missing_skills} />
            <ResultCard
              title="Relevant Experience"
              value={result.relevant_experience}
            />
            <ResultCard
              title="Relevant Projects"
              value={result.relevant_projects}
            />
            <ResultCard title="Strengths" value={result.strengths} />
            <ResultCard
              title="Improvement Areas"
              value={result.improvement_areas}
            />
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-3">
              Overall Summary
            </h2>
            <p className="text-gray-600 leading-7">{result.overall_summary}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default JDMatcher;
