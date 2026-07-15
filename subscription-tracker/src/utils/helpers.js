export const calculateMonthlyCost = (subscriptions) => {
  return subscriptions
    .filter((sub) => sub.active)
    .reduce((total, sub) => {
      if (sub.billingCycle === "monthly") return total + Number(sub.price);
      if (sub.billingCycle === "yearly") return total + Number(sub.price) / 12;
      return total;
    }, 0);
};

export const getUpcomingRenewals = (subscriptions) => {
  const today = new Date();

  return subscriptions.filter((sub) => {
    if (!sub.active) return false;

    const renewal = new Date(sub.renewalDate);
    const diffTime = renewal - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays >= 0 && diffDays <= 3;
  });
};