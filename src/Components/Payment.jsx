import Layout from "../Layout/Layout";
import React, { useState } from "react";

const FullPayment = () => {
  const initialFormData = {
    penaltyTotalAmount: "123456",
    dueAmount: "4565434",
    paidDate: "2025-07-12",
    paymentType: "Full Payment",
    paymentMethod: "Bank Deposit",
    transactionId: "bangladesh bank",
    invoiceCopyLocation: "Mirpur",
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleCancel = () => {
    setFormData(initialFormData);
  };

  return (
    <Layout>
      <div className="p-4 bg-gray-100 min-h-screen">
        <div className="w-full max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-blue-600 text-white text-center text-lg font-semibold py-3 px-4">
            Payment Information
          </div>

          <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
            {[
              {
                label: "Penalty total amount :",
                name: "penaltyTotalAmount",
                type: "number",
              },
              { label: "Due amount :", name: "dueAmount", type: "number" },
              { label: "Paid amount (Date) :", name: "paidDate", type: "date" },
            ].map((field, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4"
              >
                <label className="w-full md:w-1/3 text-gray-700 font-medium">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full md:flex-1 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            ))}

            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
              <label className="w-full md:w-1/3 text-gray-700 font-medium">
                Payment type :
              </label>
              <select
                name="paymentType"
                value={formData.paymentType}
                onChange={handleChange}
                className="w-full md:flex-1 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>Full Payment</option>
                <option>Partial Payment</option>
              </select>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
              <label className="w-full md:w-1/3 text-gray-700 font-medium">
                Payment method :
              </label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="w-full md:flex-1 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>Bank Deposit</option>
                <option>Online Transfer</option>
                <option>Cash</option>
              </select>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
              <label className="w-full md:w-1/3 text-gray-700 font-medium">
                Invoice number/Transaction ID :
              </label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                className="w-full md:flex-1 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
              <label className="w-full md:w-1/3 text-gray-700 font-medium">
                Scan copy of invoice :
              </label>
              <input
                type="text"
                name="invoiceCopyLocation"
                value={formData.invoiceCopyLocation}
                onChange={handleChange}
                className="w-full md:flex-1 border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition flex items-center justify-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex items-center justify-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default FullPayment;
