import {
  FiMail,
  FiMapPin,
  FiBriefcase,
  FiFileText,
  FiEye,
} from "react-icons/fi";

import StatusBadge from "./StatusBadge";

const ApplicantCard = ({
  applicant,
  onOpenCoverNote,
  onStatusChange,
}) => {
  const developer = applicant.developer;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 p-6">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">

        {/* Left */}
        <div className="flex gap-5">

          {/* Avatar */}
          <div className="w-20 h-20 rounded-full overflow-hidden bg-purple-100 border-2 border-purple-200 shrink-0 flex items-center justify-center">

            {developer.profilePicture ? (
              <img
                src={developer.profilePicture}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl font-bold text-purple-600">
                {developer.firstName?.[0]}
              </span>
            )}

          </div>

          {/* Details */}
          <div>

            <h2 className="text-2xl font-bold text-gray-800">
              {developer.firstName} {developer.lastName}
            </h2>

            <p className="text-purple-600 font-medium mt-1">
              {applicant.jobTitle}
            </p>

            <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">

              <span className="flex items-center gap-1">
                <FiMail size={15} />
                {developer.email}
              </span>

              {developer.location && (
                <span className="flex items-center gap-1">
                  <FiMapPin size={15} />
                  {developer.location}
                </span>
              )}

              {developer.experience && (
                <span className="flex items-center gap-1">
                  <FiBriefcase size={15} />
                  {developer.experience}
                </span>
              )}

            </div>

          </div>

        </div>

        {/* Status */}
        <div className="flex flex-col items-start lg:items-end gap-3">

          <StatusBadge status={applicant.status} />

          <select
            value={applicant.status}
            onChange={(e) =>
              onStatusChange(applicant.id, e.target.value)
            }
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="NEW">New</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="REJECTED">Rejected</option>
            <option value="HIRED">Hired</option>
          </select>

        </div>

      </div>

      {/* Skills */}

      {developer.skills?.length > 0 && (

        <div className="mt-6">

          <h3 className="font-semibold text-gray-700 mb-3">
            Skills
          </h3>

          <div className="flex flex-wrap gap-2">

            {developer.skills.map((skill) => (

              <span
                key={skill}
                className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>

      )}

      {/* Cover Note */}

      <div className="mt-6">

        <h3 className="font-semibold text-gray-700 mb-3">
          Cover Note
        </h3>

        <p className="text-gray-600 leading-7 line-clamp-3">

          {applicant.coverNote ||
            "No cover note submitted."}

        </p>

        {applicant.coverNote && (

          <button
            onClick={() => onOpenCoverNote(applicant)}
            className="mt-3 text-purple-600 hover:text-purple-700 font-semibold text-sm"
          >
            Read Full Cover Note
          </button>

        )}

      </div>

      {/* Footer */}

      <div className="border-t mt-6 pt-5 flex flex-wrap gap-3">

        <a
          href={developer.resumeUrl || applicant.cvUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-lg font-medium transition"
        >
          <FiFileText />
          View CV
        </a>

        <button
          className="inline-flex items-center gap-2 border border-purple-300 text-purple-600 hover:bg-purple-50 px-5 py-2 rounded-lg font-medium transition"
        >
          <FiEye />
          View Profile
        </button>

      </div>

    </div>
  );
};

export default ApplicantCard;