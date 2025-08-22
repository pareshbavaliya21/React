import React, { useState } from "react";
import styles from "./Pricing.module.css";
const Cursor = () => {
  const [pricingMode, setPricingMode] = useState("monthly"); // State for pricing mode

  const togglePricing = (mode) => {
    setPricingMode(mode);
  };

  const pricingPlans = [
    {
      title: "Personal",
      monthlyPrice: "$6.00",
      yearlyPrice: "$9.00",
      pricedesMonthly: "billed monthly $9.00 billed yearly",
      pricedesYearly: "billed yearly $6.00 billed monthly",
      des: "Perfect for individuals",
      features: [
        "10 projects",
        "5GB storage",
        "Analytics",
        "Free mobile app",
        "Access to forums",
      ],
      btnText: "Get Started",
    },
    {
      title: "Premium",
      monthlyPrice: "$15.00",
      yearlyPrice: "$12.00",
      pricedesMonthly: "billed monthly $12.00 billed yearly",
      pricedesYearly: "billed yearly $15.00 billed monthly",
      des: "Perfect for growing teams",
      features: [
        "Unlimited projects",
        "Unlimited storage",
        "Custom domains",
        "Bulk editing",
        "12 / 5 support",
      ],
      btnText: "Start Trial",
    },
    {
      title: "Enterprise",
      monthlyPrice: "$29.00",
      yearlyPrice: "$49.00",
      pricedesMonthly: "billed monthly $49.00 billed yearly",
      pricedesYearly: "billed yearly $29.00 billed monthly",
      des: "Advanced tools and support",
      features: [
        "Dedicated hardware",
        "99.9% uptime",
        "24/7 support",
        "Advanced analytics",
        "3rd party integrations",
      ],
      btnText: "Start Free Trial",
      enterprise: true,
    },
    {
      title: "Enterprise",
      monthlyPrice: "$29.00",
      yearlyPrice: "$49.00",
      pricedesMonthly: "billed monthly $49.00 billed yearly",
      pricedesYearly: "billed yearly $29.00 billed monthly",
      des: "Advanced tools and support",
      features: [
        "Dedicated hardware",
        "99.9% uptime",
        "24/7 support",
        "Advanced analytics",
        "3rd party integrations",
      ],
      btnText: "Start Free Trial",
      enterprise: true,
    },
    {
      title: "Enterprise",
      monthlyPrice: "$29.00",
      yearlyPrice: "$49.00",
      pricedesMonthly: "billed monthly $49.00 billed yearly",
      pricedesYearly: "billed yearly $29.00 billed monthly",
      des: "Advanced tools and support",
      features: [
        "Dedicated hardware",
        "99.9% uptime",
        "24/7 support",
        "Advanced analytics",
        "3rd party integrations",
      ],
      btnText: "Start Free Trial",
      enterprise: true,
    },
    {
      title: "Enterprise",
      monthlyPrice: "$29.00",
      yearlyPrice: "$49.00",
      pricedesMonthly: "billed monthly $49.00 billed yearly",
      pricedesYearly: "billed yearly $29.00 billed monthly",
      des: "Advanced tools and support",
      features: [
        "Dedicated hardware",
        "99.9% uptime",
        "24/7 support",
        "Advanced analytics",
        "3rd party integrations",
      ],
      btnText: "Start Free Trial",
      enterprise: true,
    },
  ];
  return (
    <>
      <div id="carouselExampleCaptions" class="carousel slide">
        <div class="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            class="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        <div class="carousel-inner">
          <div className={styles.container}>
            <header>
              <h1 className="fs-4 flex justify-center ">
                <img
                  className="h-[60px] mb-6 hover:h-[65px] hover:transition-transform"
                  src="logo.png"
                ></img>
              </h1>
              <nav>
                <a href="#">Intro</a>
                <a href="#">Features</a>
                <a href="#">Overview</a>
                <a href="#">Pricing</a>
              </nav>
              <div className={styles["pricing-header"]}>
                <h1>Take control of your productivity</h1>
                <p>
                  Start small and free, upgrade as you go. Take control of
                  everything.
                </p>
              </div>
            </header>

            {/* Pricing Switch */}
            <div className={styles.switchContainer}>
              <button
                className={`${styles.switchBtn} ${
                  pricingMode === "monthly" ? styles.active : ""
                }`}
                onClick={() => togglePricing("monthly")}
              >
                Monthly
              </button>
              <button
                className={`${styles.switchBtn} ${
                  pricingMode === "yearly" ? styles.active : ""
                }`}
                onClick={() => togglePricing("yearly")}
              >
                Yearly
              </button>
            </div>

            {/* Pricing Cards */}
            <main>
              <div className={styles.row}>
                {pricingPlans.map((plan, index) => (
                  <div
                    key={index}
                    className={`${styles.card} ${
                      plan.enterprise ? styles.enterprise : ""
                    }`}
                  >
                    <div className={styles["card-header"]}>{plan.title}</div>
                    <div className={styles["card-body"]}>
                      <h1 className={styles["pricing-card-title"]}>
                        {pricingMode === "monthly"
                          ? plan.monthlyPrice
                          : plan.yearlyPrice}
                      </h1>
                      <small>
                        {pricingMode === "monthly"
                          ? plan.pricedesMonthly
                          : plan.pricedesYearly}
                      </small>
                      <ul>
                        {plan.features.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                      <button className={styles.btn}>{plan.btnText}</button>
                    </div>
                  </div>
                ))}
              </div>
            </main>
          </div>
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </>
  );
};
export default Cursor;
