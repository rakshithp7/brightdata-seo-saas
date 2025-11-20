import { PricingTable } from "@clerk/nextjs";
import React from "react";

const PricingPage = () => {
  return (
    <div>
      <PricingTable newSubscriptionRedirectUrl="/dashboard" />
    </div>
  );
};

export default PricingPage;
