import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BottomNav from "./stickyNav";
import BottomNav2 from "./bottomnav2";
import type { ReactNode } from "react";
import {
  FaCreditCard,
  
  FaChartLine,
  FaMoneyBillWave,
} from "react-icons/fa";import { FaGift } from "react-icons/fa6";

interface Transaction {
  type: "Credit" | "Debit";
  amount: number;
  date: string;
  label: string;
  icon: ReactNode;
  status: "Pending" | "Completed";
}

const TransactionHistory: React.FC = () => {
  const [userAmount, setUserAmount] = useState<number>(0);
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [userName, setUserName] = useState<string>("");
  const [userLastName, setLastName] = useState<string>("");
  const [AcctNum, setAcctNumber] = useState<string>("");

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserAmount(user.amount || 0);
      setUserName(user.firstName || "");
      setLastName(user.lastName || "");
      setAcctNumber(user.accountNumber || "");

      // SAMPLE TRANSACTIONS WITH STATUS
      setAllTransactions([
  {
    type: "Debit",
    amount: 2000.0,
    label: "Wire Transfer to Donald T Vanpatten",
    icon: <FaCreditCard />,
    date: "2026-07-28 11:30:00",
    status: "Pending",
  },
  {
    type: "Credit",
    amount: 12500.0,
    label: "Investment Portfolio Return",
    icon: <FaChartLine />,
    date: "2026-07-24 09:45:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 850.0,
    label: "Apple Gift Card Purchase",
    icon: <FaGift />,
    date: "2026-07-20 15:00:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-07-15 10:20:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 3200.0,
    label: "International Wire Transfer",
    icon: <FaCreditCard />,
    date: "2026-07-11 13:15:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 6750.0,
    label: "Portfolio Investment Earnings",
    icon: <FaChartLine />,
    date: "2026-07-06 08:30:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 1200.0,
    label: "Account Service Payment",
    icon: <FaCreditCard />,
    date: "2026-06-29 14:10:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 18000.0,
    label: "Investment Account Transfer",
    icon: <FaMoneyBillWave />,
    date: "2026-06-23 11:45:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 450.0,
    label: "Portfolio Management Fee",
    icon: <FaCreditCard />,
    date: "2026-06-18 09:00:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 9200.0,
    label: "Dividend Distribution",
    icon: <FaChartLine />,
    date: "2026-06-12 16:25:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 2750.0,
    label: "Electronic Funds Transfer",
    icon: <FaCreditCard />,
    date: "2026-06-05 12:40:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-05-28 10:15:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 5800.0,
    label: "Investment Growth Credit",
    icon: <FaChartLine />,
    date: "2026-05-21 08:50:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 1450.0,
    label: "Account Transfer",
    icon: <FaCreditCard />,
    date: "2026-05-16 14:35:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 600.0,
    label: "Digital Services Payment",
    icon: <FaCreditCard />,
    date: "2026-05-09 11:05:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-05-01 09:30:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 7350.0,
    label: "Portfolio Investment Earnings",
    icon: <FaChartLine />,
    date: "2026-04-24 13:20:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 2100.0,
    label: "Wire Transfer",
    icon: <FaCreditCard />,
    date: "2026-04-17 15:45:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-04-10 10:00:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 950.0,
    label: "Account Administration Fee",
    icon: <FaCreditCard />,
    date: "2026-04-04 12:15:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 6400.0,
    label: "Investment Portfolio Return",
    icon: <FaChartLine />,
    date: "2026-03-27 09:40:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 1800.0,
    label: "Electronic Funds Transfer",
    icon: <FaCreditCard />,
    date: "2026-03-19 14:25:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-03-12 11:10:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 8100.0,
    label: "Dividend Distribution",
    icon: <FaChartLine />,
    date: "2026-03-05 08:35:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 1250.0,
    label: "Portfolio Management Fee",
    icon: <FaCreditCard />,
    date: "2026-02-26 16:00:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-02-18 10:45:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 5900.0,
    label: "Investment Account Earnings",
    icon: <FaChartLine />,
    date: "2026-02-11 13:30:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 2400.0,
    label: "Bank Transfer",
    icon: <FaCreditCard />,
    date: "2026-02-04 09:15:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-01-28 11:25:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 7200.0,
    label: "Portfolio Investment Earnings",
    icon: <FaChartLine />,
    date: "2026-01-20 08:45:00",
    status: "Completed",
  },
  {
    type: "Debit",
    amount: 1100.0,
    label: "Account Service Charge",
    icon: <FaCreditCard />,
    date: "2026-01-14 14:50:00",
    status: "Completed",
  },
  {
    type: "Credit",
    amount: 25000.0,
    label: "Monthly Investment Contribution",
    icon: <FaMoneyBillWave />,
    date: "2026-01-07 10:05:00",
    status: "Completed",
  },
]);
    }
  }, []);



  return (
    <>
      <div className="p-6 min-h-screen bg-gray-100">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <Link to="/dashboard">
            <button className="text-purple-600 text-xl">&larr;</button>
          </Link>
          <h1 className="text-lg font-bold text-black"> Recent Transactions </h1>
          <button className="text-purple-600 text-xl">&#x21bb;</button>
        </div>

<div className="bg-white rounded-2xl mb-4 p-6 shadow-sm border border-gray-100">
  <div className="flex items-center justify-between mb-4">
    <div>
      <p className="text-sm font-medium text-gray-500">
        Available Balance
      </p>
      <p className="text-xs text-gray-400 mt-1">
        Current account balance
      </p>
    </div>

    <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
      <span className="text-xl font-semibold text-blue-600">€</span>
    </div>
  </div>

  <div className="flex items-baseline gap-2">
    <span className="text-3xl font-bold text-gray-900">
      €{Number(userAmount).toLocaleString("de-DE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
    </span>
    <span className="text-sm text-gray-400">EUR</span>
  </div>
</div>
      

        {/* All Transactions */}
        <div className="space-y-4">
          {allTransactions.map((transaction, index) => (
            <div
              key={index}
              onClick={() => setSelectedTransaction(transaction)}
              className="cursor-pointer bg-white p-4 rounded-xl shadow-md hover:bg-gray-50 transition-all flex justify-between items-center"
            >
              <div className="flex gap-3 items-start">
                <span className="text-xl">{transaction.icon}</span>
                <div>
                  <p
                    className={`font-semibold ${
                      transaction.type === "Credit" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {transaction.label}
                  </p>

                  {/* Date */}
                  <p className="text-xs text-gray-400">{transaction.date}</p>

                  {/* Status Message */}
                  {transaction.status === "Pending" ? (
                    <p className="text-[10px] text-red-500 mt-1 italic">
                      Pending — Funds expected by 4pm December 3, 2025
                    </p>
                  ) : (
                    <p className="text-[10px] text-green-600 mt-1 italic">
                      Completed — Funds successfully processed
                    </p>
                  )}
                </div>
              </div>

              <p
                className={`font-bold text-lg ${
                  transaction.type === "Credit" ? "text-green-600" : "text-red-600"
                }`}
              >
                {transaction.type === "Credit" ? "+" : "-"}
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  minimumFractionDigits: 2,
                }).format(transaction.amount)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center px-4">
          <div className="bg-white w-full max-w-2xl p-6 rounded-md shadow-xl relative">
            <button
              onClick={() => setSelectedTransaction(null)}
              className="absolute top-2 right-4 text-gray-500 text-xl hover:text-black"
            >
              &times;
            </button>

            <h2 className="text-xl font-bold text-center mb-6">
              {selectedTransaction.label}
            </h2>

            <div className="mb-6 text-sm text-gray-700">
              <p>
                Welcome, <strong>{userName} {userLastName}</strong>
              </p>
              <p>Account Number: <strong>{AcctNum}</strong></p>
              <p>Account Balance: <strong>$73,000.00</strong></p>
              <p>Last Deposit Date: <strong>November 29, 2025</strong></p>
              <p>Reference Number: <strong>2234-WN7823490</strong></p>

              {/* Status inside modal */}
              {selectedTransaction.status === "Pending" ? (
                <p className="text-red-500 font-semibold mt-2">Status: Pending</p>
              ) : (
                <p className="text-green-600 font-semibold mt-2">Status: Completed</p>
              )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full border text-sm text-left mb-6">
                <thead>
                  <tr className="bg-gray-100 text-gray-700">
                    <th className="border px-3 py-2">Date</th>
                    <th className="border px-3 py-2">Type</th>
                    <th className="border px-3 py-2">Amount</th>
                    <th className="border px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-3 py-2">{selectedTransaction.date}</td>
                    <td className="border px-3 py-2">{selectedTransaction.label}</td>
                    <td className="border px-3 py-2">
                      {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                      }).format(selectedTransaction.amount)}
                    </td>
                    <td className="border px-3 py-2">
                      {selectedTransaction.status === "Pending" ? (
                        <span className="text-red-500 font-semibold">Pending</span>
                      ) : (
                        <span className="text-green-600 font-semibold">Completed</span>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

      <BottomNav />
      <BottomNav2 />
    </>
  );
};

export default TransactionHistory;
