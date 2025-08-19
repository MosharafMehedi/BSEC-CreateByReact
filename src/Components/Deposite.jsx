import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Layout from "../Layout/Layout";

const reportInfo = {
  organization: [
    "Bangladesh Securities and Exchange Commission",
    "Enforcement Division",
    "Enforcement Department",
    "Market, Market Intermediaries and Other Affairs Section",
  ],
  website: "www.sec.gov.bd",
  ref: "BSEC-2025-INV-001",
  date: "17/07/2025",
  description: `Here is a sample of an investigation report section, which you can customize as needed.`,
};

const generalInfo = [
  { label: "Report ID", value: "ABC Investments Ltd." },
  {
    label: "Report preparation officer",
    value: "Zahid Hasan, Managing Director",
  },
  { label: "Preparation date", value: "17/07/2025" },
  { label: "Report type", value: "Person" },
  { label: "Summary of the complaint", value: "Investigation report" },
  {
    label: "Full investigation report typed into the system",
    value: "Investigation report",
  },
];

const investorInfo = [
  { label: "Name", value: "Hasan" },
  { label: "NID Number", value: "1990123456789" },
  { label: "Contact address", value: "House #12, Road #3, Dhanmondi, Dhaka" },
  { label: "Mobile number", value: "01764783783" },
  { label: "Email", value: "LIC-ENF-456/21" },
  { label: "BO account number", value: "21, Motijheel, Dhaka" },
  { label: "Related Broker House", value: "Zahid Hasan, Managing Director" },
  { label: "Summary of the complaint", value: "zahid@abc.com, 018234567234" },
  {
    label: "Full investigation report typed into the system",
    value: "IDLC Investments",
  },
];

const PartialList = () => {
  const [data, setData] = useState({});
  const reportRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      setData({ reportInfo, generalInfo, investorInfo });
    }, 500);
  }, []);

  const handleFullPrint = () => window.print();

  const handleReportPrint = () => {
    if (!reportRef.current) return;
    const printContent = reportRef.current.innerHTML;
    const originalContent = document.body.innerHTML;
    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  return (
    <Layout>
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top buttons row - visible on mobile */}
        <div className="lg:hidden flex justify-between items-center mb-4">
          <Link
            to="/payment2"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
          >
            Confirm Deposit
          </Link>
          <button
            onClick={handleFullPrint}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
          >
            Print
          </button>
        </div>

        {/* Left column */}
        <div className="space-y-4">
          {/* Hidden on mobile, shown on lg screens */}
          <div className="hidden lg:block">
            <Link
              to="/payment2"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm inline-block"
            >
              Confirm Deposit
            </Link>
          </div>

          {data.reportInfo && (
            <div ref={reportRef}>
              <h2 className="text-lg font-semibold mb-2">Report</h2>
              <div className="border rounded-lg p-4 text-center bg-white shadow">
                {data.reportInfo.organization.map((line, idx) => (
                  <p key={idx} className={idx === 0 ? "font-semibold" : ""}>
                    {line}
                  </p>
                ))}
                <p className="text-blue-700 font-semibold underline mt-2">
                  {data.reportInfo.website}
                </p>
                <p className="mt-4 font-semibold">Ref: {data.reportInfo.ref}</p>
                <p>
                  <span className="font-bold">Date:</span> {data.reportInfo.date}
                </p>
                <p className="mt-4 text-sm text-gray-700 text-left">
                  {data.reportInfo.description}
                </p>
                <div className="mt-4">
                  <button
                    onClick={handleReportPrint}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-md"
                  >
                    Print
                  </button>
                </div>
              </div>
            </div>
          )}

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm">
            📎 Attachment
          </button>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Hidden on mobile, shown on lg screens */}
          <div className="hidden lg:flex justify-end">
            <button
              onClick={handleFullPrint}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            >
              Print
            </button>
          </div>

          {data.generalInfo && (
            <div className="bg-white shadow rounded-lg overflow-x-auto">
              <h2 className="text-lg font-semibold mb-2 p-4">
                General Information
              </h2>
              <table className="w-full border border-gray-300 text-sm">
                <tbody>
                  {data.generalInfo.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-2 border">{item.label}</td>
                      <td className="p-2 border">{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {data.investorInfo && (
            <div className="bg-white shadow rounded-lg overflow-x-auto">
              <h2 className="text-lg font-semibold mb-2 p-4">
                Individual Investor Information
              </h2>
              <table className="w-full border border-gray-300 text-sm">
                <tbody>
                  {data.investorInfo.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-2 border">{item.label}</td>
                      <td className="p-2 border">{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default PartialList;