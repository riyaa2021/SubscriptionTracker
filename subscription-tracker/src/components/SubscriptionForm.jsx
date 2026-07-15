import React, { useState } from "react";

function SubscriptionForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    billingCycle: "monthly",
    renewalDate: "",
    active: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.renewalDate) {
      alert("Please fill all fields");
      return;
    }

    const newSubscription = {
      ...formData,
      id: Date.now().toString(),
      price: Number(formData.price),
    };

    onAdd(newSubscription);

    setFormData({
      name: "",
      price: "",
      billingCycle: "monthly",
      renewalDate: "",
      active: true,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Add Subscription</h2>

      <input
        type="text"
        name="name"
        placeholder="Subscription name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
      />

      <select
        name="billingCycle"
        value={formData.billingCycle}
        onChange={handleChange}
      >
        <option value="monthly">Monthly</option>
        <option value="yearly">Yearly</option>
      </select>

      <input
        type="date"
        name="renewalDate"
        value={formData.renewalDate}
        onChange={handleChange}
      />

      <label>
        <input
          type="checkbox"
          name="active"
          checked={formData.active}
          onChange={handleChange}
        />
        Active
      </label>

      <button type="submit">Add</button>
    </form>
  );
}

export default SubscriptionForm;