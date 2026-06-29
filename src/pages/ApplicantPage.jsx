import { useState, useEffect, useMemo } from "react";

import ApplicantCard from "../components/ApplicantCard";
import ApplicantFilters from "../components/ApplicantFilters";
import CoverNoteModal from "../components/CoverNoteModal";
import Spinner from "../components/Spinner";

const ITEMS_PER_PAGE = 5;

const ApplicantsPage = () => {
  const token = localStorage.getItem("token");

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [sort, setSort] = useState("newest");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Cover Note Modal
  const [showModal, setShowModal] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  // -----------------------------
  // Fetch Applications
  // -----------------------------
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `${import.meta.env.VITE_API_BASE}/api/applications/employer/mine`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error("Could not load applications.");
        }

        const data = await res.json();

        setApplications(data);
      } catch (err) {
        console.error(err);
        setError(err.message || "Network Error");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [token]);

  // -----------------------------
  // Update Status
  // -----------------------------
  const updateStatus = async (applicationId, newStatus) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE}/api/applications/${applicationId}/status`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Could not update status");
      }

      setApplications((prev) =>
        prev.map((application) =>
          application.id === applicationId
            ? { ...application, status: newStatus }
            : application
        )
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update application.");
    }
  };

  // -----------------------------
  // Open Cover Note
  // -----------------------------
  const openCoverNote = (application) => {
    setSelectedApplicant(application);
    setShowModal(true);
  };

  const closeCoverNote = () => {
    setSelectedApplicant(null);
    setShowModal(false);
  };

  // -----------------------------
  // Unique Jobs
  // -----------------------------
  const jobs = useMemo(() => {
    const map = new Map();

    applications.forEach((app) => {
      map.set(app.jobId, {
        id: app.jobId,
        title: app.jobTitle,
      });
    });

    return [...map.values()];
  }, [applications]);

  // -----------------------------
  // Filter + Search + Sort
  // -----------------------------
  const filteredApplicants = useMemo(() => {
    let data = [...applications];

    // Search
    if (search.trim()) {
      const term = search.toLowerCase();

      data = data.filter((app) => {
        const dev = app.developer;

        return (
          `${dev.firstName} ${dev.lastName}`
            .toLowerCase()
            .includes(term) ||
          dev.email.toLowerCase().includes(term) ||
          app.jobTitle.toLowerCase().includes(term)
        );
      });
    }

    // Status
    if (status) {
      data = data.filter((app) => app.status === status);
    }

    // Job
    if (selectedJob) {
      data = data.filter(
        (app) => String(app.jobId) === selectedJob
      );
    }

    // Sorting
    switch (sort) {
      case "oldest":
        data.sort(
          (a, b) =>
            new Date(a.appliedAt) -
            new Date(b.appliedAt)
        );
        break;

      case "name":
        data.sort((a, b) =>
          a.developer.firstName.localeCompare(
            b.developer.firstName
          )
        );
        break;

      default:
        data.sort(
          (a, b) =>
            new Date(b.appliedAt) -
            new Date(a.appliedAt)
        );
    }

    return data;
  }, [
    applications,
    search,
    status,
    selectedJob,
    sort,
  ]);

  // -----------------------------
  // Pagination
  // -----------------------------
  const totalPages = Math.ceil(
    filteredApplicants.length / ITEMS_PER_PAGE
  );

  const currentApplicants = filteredApplicants.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
    // -----------------------------
  // Loading
  // -----------------------------
  if (loading) {
    return <Spinner loading={loading} />;
  }

  // -----------------------------
  // Error
  // -----------------------------
  if (error) {
    return (
      <section className="min-h-screen bg-purple-50 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-red-500">
            Something went wrong
          </h2>

          <p className="mt-3 text-gray-500">
            {error}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-purple-50 py-8 px-4">

      <div className="container mx-auto max-w-7xl">

        {/* Page Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">

          <div>

            <h1 className="text-4xl font-bold text-gray-800">
              Applicants
            </h1>

            <p className="text-gray-500 mt-2">
              Manage everyone who has applied to your jobs.
            </p>

          </div>

          <div className="mt-4 md:mt-0 bg-white shadow rounded-xl px-6 py-4">

            <p className="text-gray-500 text-sm">
              Total Applications
            </p>

            <h2 className="text-3xl font-bold text-purple-600">
              {applications.length}
            </h2>

          </div>

        </div>

        {/* Filters */}

        <ApplicantFilters
          search={search}
          onSearchChange={setSearch}

          status={status}
          onStatusChange={setStatus}

          sort={sort}
          onSortChange={setSort}

          jobs={jobs}

          selectedJob={selectedJob}
          onJobChange={setSelectedJob}
        />

        {/* Empty State */}

        {filteredApplicants.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-md py-20 text-center">

            <h2 className="text-2xl font-bold text-gray-700">
              No Applicants Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try changing your search or filters.
            </p>

          </div>

        ) : (

          <div className="space-y-6">

            {currentApplicants.map((application) => (

              <ApplicantCard
                key={application.id}

                applicant={application}

                onOpenCoverNote={openCoverNote}

                onStatusChange={updateStatus}
              />

            ))}

          </div>

        )}

        {/* Pagination */}

        {totalPages > 1 && (

          <div className="flex justify-center gap-3 mt-10 flex-wrap">

            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => page - 1)
              }
              className="px-5 py-2 rounded-lg bg-white shadow disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => (

                <button
                  key={index}
                  onClick={() =>
                    setCurrentPage(index + 1)
                  }
                  className={`px-4 py-2 rounded-lg transition

                    ${
                      currentPage === index + 1

                        ? "bg-purple-500 text-white"

                        : "bg-white shadow"
                    }
                  `}
                >
                  {index + 1}
                </button>

              )
            )}

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((page) => page + 1)
              }
              className="px-5 py-2 rounded-lg bg-white shadow disabled:opacity-40"
            >
              Next
            </button>

          </div>

        )}

      </div>

      {/* Cover Note Modal */}

      <CoverNoteModal
        isOpen={showModal}
        applicant={selectedApplicant}
        onClose={closeCoverNote}
      />

    </section>
  );
};

export default ApplicantsPage;