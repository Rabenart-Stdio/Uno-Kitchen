"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

interface BreadcrumbStepsProps {
  currentStep: 1 | 2 | 3;
}

export default function BreadcrumbSteps({ currentStep }: BreadcrumbStepsProps) {
  const steps = [
    { number: 1, label: "01 BASKET", href: "/cart" },
    { number: 2, label: "02 DETAILS", href: "/checkout" },
    { number: 3, label: "03 WHATSAPP", href: "/order-preview" },
  ];

  return (
    <nav aria-label="Progress pemesanan" className="step-nav-bar">
      {steps.map((step, index) => {
        const isCurrent = step.number === currentStep;
        const isCompleted = step.number < currentStep;

        return (
          <React.Fragment key={step.number}>
            {index > 0 && <div className="step-divider" />}
            <div
              className={`step-item ${isCurrent ? "active" : ""} ${
                isCompleted ? "completed" : ""
              }`}
            >
              {isCompleted ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    backgroundColor: "#10B981",
                    color: "#FFFFFF",
                  }}
                >
                  <Check size={11} strokeWidth={3} />
                </span>
              ) : null}
              {step.number <= currentStep ? (
                <Link
                  href={step.href}
                  style={{
                    color: isCurrent ? "var(--color-primary)" : isCompleted ? "#10B981" : "inherit",
                    fontWeight: isCurrent ? 800 : 700,
                  }}
                >
                  {step.label}
                </Link>
              ) : (
                <span>{step.label}</span>
              )}
            </div>
          </React.Fragment>
        );
      })}
    </nav>
  );
}

