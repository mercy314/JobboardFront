import { FiX, FiUser, FiBriefcase } from "react-icons/fi";

const CoverNoteModal = ({
  isOpen,
  onClose,
  applicant,
}) => {
  if (!isOpen || !applicant) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-purple-100 overflow-hidden flex items-center justify-center">
              {applicant.developer?.profilePicture ? (
                <img
                  src={applicant.developer.profilePicture}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <FiUser
                  size={24}
                  className="text-purple-600"
                />
              )}
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {applicant.developer?.firstName}{" "}
                {applicant.developer?.lastName}
              </h2>

              <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                <FiBriefcase size={14} />
                {applicant.jobTitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-red-500 transition"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 overflow-y-auto max-h-[55vh]">
          <h3 className="font-semibold text-gray-700 mb-4 text-lg">
            Cover Note
          </h3>

          <div className="bg-purple-50 rounded-xl p-5 border border-purple-100">
            <p className="text-gray-700 whitespace-pre-wrap leading-8">
              {applicant.coverNote || "No cover note provided."}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-purple-500 hover:bg-purple-600 text-white font-medium px-6 py-2 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoverNoteModal;