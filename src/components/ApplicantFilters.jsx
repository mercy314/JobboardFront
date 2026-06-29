import { FiSearch } from "react-icons/fi";

const ApplicantFilters = ({
  search,
  onSearchChange,

  status,
  onStatusChange,

  sort,
  onSortChange,

  jobs,
  selectedJob,
  onJobChange,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">

        {/* Search */}
        <div className="relative lg:col-span-2">
          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search applicants..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full border border-gray-200 rounded-lg py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Job Filter */}
        <select
          value={selectedJob}
          onChange={(e) => onJobChange(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="">All Jobs</option>

          {jobs.map((job) => (
            <option
              key={job.id}
              value={job.id}
            >
              {job.title}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="">All Statuses</option>
          <option value="NEW">New</option>
          <option value="UNDER_REVIEW">Under Review</option>
          <option value="SHORTLISTED">Shortlisted</option>
          <option value="REJECTED">Rejected</option>
          <option value="HIRED">Hired</option>
        </select>
      </div>

      {/* Sort */}
      <div className="flex justify-end mt-4">
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </div>
    </div>
  );
};

export default ApplicantFilters;