import React from "react";
import { calculateMonthlyCost } from "../utils/helpers";

function Dashboard({ subscriptions }) {
  const totalMonthly = calculateMonthlyCost(subscriptions);

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Total Monthly Spending: ₹{totalMonthly.toFixed(2)}</p>
      <p>Total Subscriptions: {subscriptions.length}</p>
    </div>
  );
}

export default Dashboard;