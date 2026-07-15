import React from "react";
import { getUpcomingRenewals } from "../utils/helpers";

function RenewalAlerts({ subscriptions }) {
  const upcoming = getUpcomingRenewals(subscriptions);

  return (
    <div className="alerts">
      <h2>Upcoming Renewals</h2>
      {upcoming.length === 0 ? (
        <p>No upcoming renewals in the next 3 days.</p>
      ) : (
        <ul>
          {upcoming.map((sub) => (
            <li key={sub.id}>
              {sub.name} renews on {sub.renewalDate}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RenewalAlerts;