import React from "react";

function SubscriptionCard({ subscription, onDelete, onToggle }) {
  return (
    <div className="card">
      <h3>{subscription.name}</h3>
      <p>Price: ₹{subscription.price}</p>
      <p>Cycle: {subscription.billingCycle}</p>
      <p>Renewal: {subscription.renewalDate}</p>
      <p>Status: {subscription.active ? "Active" : "Inactive"}</p>

      <button onClick={() => onToggle(subscription.id)}>
        Mark as {subscription.active ? "Inactive" : "Active"}
      </button>

      <button onClick={() => onDelete(subscription.id)}>Delete</button>
    </div>
  );
}

export default SubscriptionCard;