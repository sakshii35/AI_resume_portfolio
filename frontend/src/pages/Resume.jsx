import {
  User,
  GraduationCap,
  BriefcaseBusiness,
  Code,
  FolderKanban,
  Award,
  BookOpen,
  Mail,
  Link,
  FileText,
} from "lucide-react";

function Resume({ candidateProfile }) {
  if (!candidateProfile) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center border border-gray-100">
        <FileText size={45} className="mx-auto text-green-600 mb-4" />

        <h2 className="text-xl font-semibold text-gray-800">
          No Resume Uploaded
        </h2>

        <p className="text-gray-500 mt-2">
          Please upload your resume from the Dashboard first.
        </p>
      </div>
    );
  }

  const profile = candidateProfile;

  const Section = ({ icon: Icon, title, children }) => (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="bg-green-100 p-3 rounded-xl">
          <Icon size={22} className="text-green-700" />
        </div>
        <h2 className="text-lg font-bold text-gray-800">{title}</h2>
      </div>
      {children}
    </section>
  );

  const renderValue = (value) => {
    if (value === null || value === undefined || value === "") {
      return "Not available";
    }

    if (Array.isArray(value)) {
      return value.length ? value.join(", ") : "Not available";
    }

    if (typeof value === "object") {
      return Object.entries(value)
        .map(([key, val]) => `${key.replaceAll("_", " ")}: ${renderValue(val)}`)
        .join(" | ");
    }

    return String(value);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Resume</h1>
          <p className="text-gray-500 mt-1">
            Your extracted professional profile
          </p>
        </div>

        <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-medium">
          <FileText size={18} />
          Resume Available
        </div>
      </div>

      {/* Personal Information */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <User size={32} className="text-green-700" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {profile.name || "Candidate Name"}
            </h2>
            <p className="text-gray-500">
              {profile.title || "Professional Title"}
            </p>
          </div>
        </div>
      </section>

      {/* Professional Summary */}
      <Section icon={User} title="Professional Summary">
        <p className="text-gray-600 leading-7">
          {profile.summary || "Summary not available."}
        </p>
      </Section>

      {/* Technical Skills */}
      <Section icon={Code} title="Technical Skills">
        {profile.skills?.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {profile.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-green-50 text-green-700 border border-green-100 px-4 py-2 rounded-lg text-sm font-medium"
              >
                {renderValue(skill)}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No skills available.</p>
        )}
      </Section>

      {/* Education */}
      <Section icon={GraduationCap} title="Education">
        {profile.education?.length > 0 ? (
          <div className="space-y-4">
            {profile.education.map((item, index) => (
              <div key={index} className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold text-gray-800">
                  {item.degree || "Degree not available"}
                </h3>
                <p className="text-gray-600">
                  {item.institution ||
                    item.university ||
                    "Institution not available"}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {item.graduation_year || item.year || ""}
                  {item.cgpa ? ` · CGPA: ${item.cgpa}` : ""}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">Education details not available.</p>
        )}
      </Section>

      {/* Work Experience */}
      <Section icon={BriefcaseBusiness} title="Work Experience">
        {profile.experience?.length > 0 ? (
          <div className="space-y-5">
            {profile.experience.map((item, index) => (
              <div key={index} className="border-l-4 border-green-500 pl-4">
                <h3 className="font-semibold text-gray-800">
                  {item.position || item.role || item.title || "Position"}
                </h3>
                <p className="text-gray-600">
                  {item.company || "Company not available"}
                </p>
                <p className="text-sm text-gray-500">
                  {item.duration || item.period || ""}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  {renderValue(item.responsibilities || item.description)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">Experience details not available.</p>
        )}
      </Section>

      {/* Projects */}
      <Section icon={FolderKanban} title="Projects">
        {profile.projects?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.projects.map((item, index) => (
              <div key={index} className="bg-green-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-800">
                  {item.name || item.title || "Project"}
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  {item.description || "Description not available."}
                </p>
                <p className="text-xs text-green-700 mt-3">
                  {renderValue(item.technologies || item.tech_stack)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No projects available.</p>
        )}
      </Section>

      {/* Achievements */}
      <Section icon={Award} title="Achievements">
        {profile.achievements?.length > 0 ? (
          <ul className="space-y-3">
            {profile.achievements.map((item, index) => (
              <li key={index} className="flex gap-3 text-gray-600">
                <Award size={18} className="text-green-600 shrink-0" />
                {renderValue(item)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">No achievements available.</p>
        )}
      </Section>

      {/* Certifications */}
      <Section icon={BookOpen} title="Certifications">
        {profile.certifications?.length > 0 ? (
          <ul className="space-y-3">
            {profile.certifications.map((item, index) => (
              <li key={index} className="flex gap-3 text-gray-600">
                <BookOpen size={18} className="text-green-600 shrink-0" />
                {renderValue(item)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">No certifications available.</p>
        )}
      </Section>

      {/* Contact Information */}
      <Section icon={Mail} title="Contact Information">
        <div className="space-y-3 text-gray-600">
          {profile.contact_info &&
            Object.entries(profile.contact_info).map(([key, value]) => (
              <p key={key}>
                <span className="font-medium capitalize">
                  {key.replaceAll("_", " ")}:
                </span>{" "}
                {renderValue(value)}
              </p>
            ))}

          {!profile.contact_info && (
            <p className="text-gray-400">Contact details not available.</p>
          )}
        </div>
      </Section>

      {/* Social Links */}
      <Section icon={Link} title="Social Links">
        <div className="space-y-3 text-gray-600">
          {profile.social_links &&
            Object.entries(profile.social_links).map(([key, value]) => (
              <p key={key}>
                <span className="font-medium capitalize">
                  {key.replaceAll("_", " ")}:
                </span>{" "}
                {renderValue(value)}
              </p>
            ))}

          {!profile.social_links && (
            <p className="text-gray-400">Social links not available.</p>
          )}
        </div>
      </Section>
    </div>
  );
}

export default Resume;
