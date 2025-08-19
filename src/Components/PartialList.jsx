import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Layout from "../Layout/Layout";

const Partial = () => {
  // State management
  const [caseNumberFilter, setCaseNumberFilter] = useState("");
  const [applicationFilter, setApplicationFilter] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  
  // Sample data - replace with your actual data
  const [applicationTypes] = useState(["Type 1", "Type 2", "Type 3"]);
  const [companyNames] = useState(["Company A", "Company B", "Company C"]);
  const [reports] = useState([
    {
      serial: 1,
      caseNumber: "CASE001",
      companyName: "Company A",
      applicationType: "Type 1",
      summary: "Sample summary"
    },
    {
      serial: 2,
      caseNumber: "CASE002",
      companyName: "Company B",
      applicationType: "Type 2",
      summary: "Another summary"
    },
    {
      serial: 3,
      caseNumber: "CASE003",
      companyName: "Company C",
      applicationType: "Type 3",
      summary: "Third summary"
    }
  ]);

  // Filter reports based on filter criteria
  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      const matchesCaseNumber = report.caseNumber.toLowerCase().includes(caseNumberFilter.toLowerCase());
      const matchesApplication = applicationFilter === "" || report.applicationType === applicationFilter;
      const matchesCompany = companyFilter === "" || report.companyName === companyFilter;
      
      return matchesCaseNumber && matchesApplication && matchesCompany;
    });
  }, [reports, caseNumberFilter, applicationFilter, companyFilter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredReports.length / rowsPerPage);
  const paginatedReports = filteredReports.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // Handle search button click (optional - filters work automatically)
  const handleSearch = () => {
    setPage(1); // Reset to first page when searching
  };

  return (
    <Layout>
      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="bg-blue-600 text-white py-4 text-center text-xl md:text-2xl font-semibold">
          Partial Payment list
        </div>

        <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Case number
            </label>
            <input
              type="text"
              placeholder="Search"
              value={caseNumberFilter}
              onChange={(e) => {
                setCaseNumberFilter(e.target.value);
                setPage(1); // Reset to first page when filter changes
              }}
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Application type
            </label>
            <select
              value={applicationFilter}
              onChange={(e) => {
                setApplicationFilter(e.target.value);
                setPage(1); // Reset to first page when filter changes
              }}
              className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">All Types</option>
              {applicationTypes.map((type, index) => (
                <option key={index} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name / Company Name
            </label>
            <select
              value={companyFilter}
              onChange={(e) => {
                setCompanyFilter(e.target.value);
                setPage(1); // Reset to first page when filter changes
              }}
              className="w-full border rounded-md px-3 py-2 mb-3 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">All Companies</option>
              {companyNames.map((name, index) => (
                <option key={index} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <button 
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md w-full"
            >
              Search →
            </button>
          </div>
        </div>

        <div className="p-4 md:p-6">
          <div className="overflow-x-auto border border-gray-200 rounded-lg shadow">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="px-2 py-2 md:px-4">Serial No</th>
                  <th className="px-2 py-2 md:px-4">Case number</th>
                  <th className="px-2 py-2 md:px-4">Company Name</th>
                  <th className="px-2 py-2 md:px-4">Application type</th>
                  <th className="px-2 py-2 md:px-4">Summary</th>
                  <th className="px-2 py-2 md:px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedReports.length > 0 ? (
                  paginatedReports.map((report) => (
                    <tr key={report.serial} className="border-t">
                      <td className="px-2 py-2 md:px-4">{report.serial}</td>
                      <td className="px-2 py-2 md:px-4">{report.caseNumber}</td>
                      <td className="px-2 py-2 md:px-4">{report.companyName}</td>
                      <td className="px-2 py-2 md:px-4 font-bold">
                        {report.applicationType}
                      </td>
                      <td className="px-2 py-2 md:px-4">{report.summary}</td>
                      <td className="px-2 py-2 md:px-4">
                        <Link to="/payment">
                          <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm whitespace-nowrap">
                            Details
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-gray-500">
                      No results found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center mt-4 text-sm text-gray-600">
            <span className="mb-2 md:mb-0">
              Rows Per Page: {rowsPerPage} | Page {page} of {totalPages}
            </span>
            <div className="flex space-x-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="p-1 rounded hover:bg-gray-200 disabled:opacity-50"
              >
                ←
              </button>
              <button
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage((p) => p + 1)}
                className="p-1 rounded hover:bg-gray-200 disabled:opacity-50"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Partial;