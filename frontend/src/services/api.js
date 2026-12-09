
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// Upload Resume

export const uploadResume = async (file, candidateId = null) => {
  const formData = new FormData();
  formData.append("file", file);

  if (candidateId) {
    formData.append("candidate_id", candidateId);
  }

  const response = await fetch(`${API_BASE_URL}/upload-resume`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Resume upload failed");
  }

  return await response.json();
};


// Send message to AI Assistant
export const sendChatMessage = async (candidateId, question) => {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      candidate_id: candidateId,
      question: question,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to get AI response");
  }

  return await response.json();
};

// Fetch saved candidate profile
export const getCandidate = async (candidateId) => {
  const response = await fetch(
    `${API_BASE_URL}/candidate/${candidateId}`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to fetch candidate");
  }

  return await response.json();
};
