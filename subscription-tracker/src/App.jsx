import React, { useEffect, useState } from "react";
import SubscriptionForm from "./components/SubscriptionForm";
import SubscriptionList from "./components/SubscriptionList";
import Dashboard from "./components/Dashboard";
import RenewalAlerts from "./components/RenewalAlerts";

function App() {
  const [subscriptions, setSubscriptions] = useState(() => {
    const savedData = localStorage.getItem("subscriptions");
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem("subscriptions", JSON.stringify(subscriptions));
  }, [subscriptions]);

  const addSubscription = (newSubscription) => {
    setSubscriptions((prev) => [...prev, newSubscription]);
  };

  const deleteSubscription = (id) => {
    setSubscriptions((prev) => prev.filter((sub) => sub.id !== id));
  };

  const toggleSubscriptionStatus = (id) => {
    setSubscriptions((prev) =>
      prev.map((sub) =>
        sub.id === id ? { ...sub, active: !sub.active } : sub
      )
    );
  };

  return (
    <div className="container">
      <h1>Subscription Tracker</h1>

      <Dashboard subscriptions={subscriptions} />
      <RenewalAlerts subscriptions={subscriptions} />
      <SubscriptionForm onAdd={addSubscription} />
      <SubscriptionList
        subscriptions={subscriptions}
        onDelete={deleteSubscription}
        onToggle={toggleSubscriptionStatus}
      />
    </div>
  );
}

export default App;