import React, { useState } from "react";
import Layout from "../Layout/Layout";

const Payment2 = () => {
  const initialFormData = {
    fineAmount: "",
    paymentAmount: "",
    paymentDate: "12/07/2025",
    paymentStatus: "Full Payment",
    paymentMethod: "Bank Deposit",
    bankName: "bangladesh bank",
    branchName: "Mirpur",
    transactionId: "",
    shipmentStatus: "Pending / Won / Lost / Settled",
    checkNumber: "",
    invoiceFile: null,
    paymentProof: "Company license revoked",
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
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
        <div className="w-full max-w-4xl mx-auto bg-white shadow-lg border border-gray-200">
          <div className="bg-blue-600 text-white text-lg font-bold text-center py-3">
            Payment Information
          </div>

          <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">Fine amount :</label>
              <input
                type="text"
                name="fineAmount"
                value={formData.fineAmount}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Payment amount :
              </label>
              <input
                type="text"
                name="paymentAmount"
                value={formData.paymentAmount}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Payment date :
              </label>
              <input
                type="text"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Payment status :
              </label>
              <select
                name="paymentStatus"
                value={formData.paymentStatus}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              >
                <option value="Full Payment">Full Payment</option>
                <option value="Partial Payment">Partial Payment</option>
                <option value="Pending">Pending</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Payment method :
              </label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              >
                <option value="Bank Deposit">Bank Deposit</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Cash">Cash</option>
                <option value="Online Transfer">Online Transfer</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">Bank name :</label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">Branch name :</label>
              <input
                type="text"
                name="branchName"
                value={formData.branchName}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Challan Number / Transaction ID :
              </label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Shipment status :
              </label>
              <select
                name="shipmentStatus"
                value={formData.shipmentStatus}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              >
                <option value="Pending">Pending</option>
                <option value="Won">Won</option>
                <option value="Lost">Lost</option>
                <option value="Settled">Settled</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Check number (If any) :
              </label>
              <input
                type="text"
                name="checkNumber"
                value={formData.checkNumber}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Scanned copy of invoice :
              </label>
              <input
                type="file"
                name="invoiceFile"
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <label className="text-gray-700 font-medium">
                Receipt/proof of payment :
              </label>
              <input
                type="text"
                name="paymentProof"
                value={formData.paymentProof}
                onChange={handleChange}
                className="md:col-span-2 border border-gray-300 px-3 py-2 rounded-md w-full"
              />
            </div>

            <div className="flex flex-col gap-2 w-full justify-center mt-8 pb-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md flex items-center justify-center gap-2 shadow-md"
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
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                SAVE
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md flex items-center justify-center gap-2 shadow-md"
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
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Payment2;
