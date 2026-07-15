import React from "react";
import SubscriptionCard from "./SubscriptionCard";

function SubscriptionList({ subscriptions, onDelete, onToggle }) {
  if (subscriptions.length === 0) {
    return <p>No subscriptions added yet.</p>;
  }

  return (
    <div className="list">
      {subscriptions.map((sub) => (
        <SubscriptionCard
          key={sub.id}
          subscription={sub}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default SubscriptionList;