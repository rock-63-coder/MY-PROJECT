import { useState, useEffect } from 'react';
import axiosClient from '../utils/axiosClient';

const SubmissionHistory = ({ problemId }) => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        const response = await axiosClient.get(`/problem/submittedProblem/${problemId}`);
        setSubmissions(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch submission history');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [problemId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'badge-success';
      case 'wrong': return 'badge-error';
      case 'error': return 'badge-warning';
      case 'pending': return 'badge-info';
      default: return 'badge-neutral';
    }
  };

  const formatMemory = (memory) => {
    if (memory < 1024) return `${memory} kB`;
    return `${(memory / 1024).toFixed(2)} MB`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error shadow-lg my-4">
        <div>
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
  <h2 className="text-3xl font-extrabold mb-8 text-center
                 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                 bg-clip-text text-transparent">
    Submission History
  </h2>
  
  {submissions.length === 0 ? (
    <div className="alert bg-white/80 backdrop-blur-xl
                    border border-info/30
                    shadow-xl shadow-info/20
                    rounded-2xl">
      <div className="flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg"
             className="stroke-info flex-shrink-0 h-7 w-7"
             fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856
                   c1.54 0 2.502-1.667 1.732-3L13.732 4
                   c-.77-1.333-2.694-1.333-3.464 0L3.34 16
                   c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span className="font-medium text-info">
          No submissions found for this problem
        </span>
      </div>
    </div>
  ) : (
    <>
      <div className="overflow-x-auto rounded-2xl
                      bg-white/80 backdrop-blur-xl
                      shadow-xl shadow-black/10
                      border border-base-300">
        <table className="table table-zebra w-full">
          <thead className="bg-base-200 text-base font-semibold">
            <tr>
              <th>#</th>
              <th>Language</th>
              <th>Status</th>
              <th>Runtime</th>
              <th>Memory</th>
              <th>Test Cases</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {submissions.map((sub, index) => (
              <tr
                key={sub._id}
                className="transition-all duration-300
                           hover:bg-primary/5
                           hover:scale-[1.01]">
                <td className="font-semibold">{index + 1}</td>

                <td className="font-mono text-sm">{sub.language}</td>

                <td>
                  <span
                    className={`badge px-3 py-2 text-sm font-medium
                                shadow-md ${getStatusColor(sub.status)}`}
                  >
                    {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                  </span>
                </td>

                <td className="font-mono text-sm">{sub.runtime} sec</td>

                <td className="font-mono text-sm">{formatMemory(sub.memory)}</td>

                <td className="font-mono text-sm">
                  {sub.testCasesPassed}/{sub.testCasesTotal}
                </td>

                <td className="text-sm">{formatDate(sub.createdAt)}</td>

                <td>
                  <button
                    className="btn btn-sm btn-outline
                               transition-all duration-300
                               hover:btn-primary
                               hover:shadow-[0_0_15px_rgba(99,102,241,0.6)]
                               hover:scale-105"
                    onClick={() => setSelectedSubmission(sub)}
                  >
                    Code
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-sm text-center text-gray-500">
        Showing <span className="font-semibold">{submissions.length}</span> submissions
      </p>
    </>
  )}
      {/* Code View Modal */}
     {selectedSubmission && (
  <div className="modal modal-open backdrop-blur-sm">
    <div className="modal-box w-11/12 max-w-6xl
                    bg-base-100/90 backdrop-blur-xl
                    border border-base-300
                    shadow-2xl">

      {/* Header */}
      <h3 className="font-extrabold text-xl mb-6
                     bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500
                     bg-clip-text text-transparent">
        Submission Details • {selectedSubmission.language}
      </h3>

      {/* Stats Badges */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-3 mb-4">
          <span className={`badge px-4 py-2 text-sm shadow-md
                            ${getStatusColor(selectedSubmission.status)}`}>
            {selectedSubmission.status}
          </span>

          <span className="badge badge-outline px-4 py-2">
            ⏱ Runtime: {selectedSubmission.runtime}s
          </span>

          <span className="badge badge-outline px-4 py-2">
            💾 Memory: {formatMemory(selectedSubmission.memory)}
          </span>

          <span className="badge badge-outline px-4 py-2">
            ✅ Passed: {selectedSubmission.testCasesPassed}/{selectedSubmission.testCasesTotal}
          </span>
        </div>

        {/* GFG / LeetCode Style Progress Bar */}
        <div className="mt-4">
          <p className="text-sm font-medium mb-2 text-gray-600">
            Test Case Performance
          </p>

          <div className="w-full bg-base-300 rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-400 to-emerald-500
                         transition-all duration-700"
              style={{
                width: `${
                  (selectedSubmission.testCasesPassed /
                    selectedSubmission.testCasesTotal) * 100
                }%`,
              }}
            />
          </div>

          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span>{selectedSubmission.testCasesTotal}</span>
          </div>
        </div>

        {/* Error */}
        {selectedSubmission.errorMessage && (
          <div className="alert alert-error mt-5 shadow-lg">
            <div>
              <span>{selectedSubmission.errorMessage}</span>
            </div>
          </div>
        )}
      </div>

      {/* Code Section */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-10
                        bg-gradient-to-r from-gray-800 to-gray-900
                        rounded-t-lg" />

        <pre className="pt-12 p-5 bg-gray-900 text-gray-100
                         rounded-lg overflow-x-auto
                         shadow-inner text-sm">
          <code>{selectedSubmission.code}</code>
        </pre>
      </div>

      {/* Actions */}
      <div className="modal-action">
        <button
          className="btn btn-outline
                     hover:btn-primary
                     transition-all duration-300
                     hover:scale-105"
          onClick={() => setSelectedSubmission(null)}
        >
          Close
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default SubmissionHistory;