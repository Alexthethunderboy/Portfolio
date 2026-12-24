"use client";

import { useEffect, useRef, useState } from "react";

/** Public menu prices for suya. */
const PORTIONS = [
  { label: "1 portion", price: 1500 },
  { label: "3 portions", price: 3500 },
  { label: "5 portions", price: 5500 },
];

const naira = (value: number) => `₦${value.toLocaleString("en-NG")}`;

/** A small model of the idea: change one order and every screen agrees. */
export default function OneSetOfRules() {
  const [choice, setChoice] = useState(0);
  const choices = useRef<HTMLFieldSetElement>(null);
  const { label, price } = PORTIONS[choice];

  // Keep a choice made before the page finished loading.
  useEffect(() => {
    const picked = [...(choices.current?.querySelectorAll("input") ?? [])].findIndex((input) => input.checked);
    if (picked > 0) setChoice(picked);
  }, []);

  const screens = [
    { name: "Website", line: "Add to basket" },
    { name: "Phone app", line: "Your basket" },
    { name: "Staff dashboard", line: "New order" },
  ];

  return (
    <div className="rules">
      <fieldset ref={choices}>
        <legend className="text-lg font-bold">Order some suya</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {PORTIONS.map((portion, index) => (
            <label key={portion.label} className="rules-choice">
              <input type="radio" name="portions" checked={choice === index} onChange={() => setChoice(index)} className="sr-only" />
              {portion.label}
            </label>
          ))}
        </div>
      </fieldset>

      <svg key={`line-${choice}`} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" className="rules-lines">
        {[200, 600, 1000].map((x) => <path key={x} d={`M 600 0 V 60 H ${x} V 120`} />)}
      </svg>

      <ul className="grid gap-4 md:grid-cols-3 md:gap-8">
        {screens.map((screen) => (
          <li key={screen.name} className="bg-carbon p-6 text-white md:p-8">
            <p className="font-bold text-voltage">{screen.name}</p>
            <p className="mt-6 text-white/75">{screen.line}: suya, {label}</p>
            <p key={price} className="rules-price display-heading mt-1 text-5xl">{naira(price)}</p>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="sr-only">Suya, {label}: {naira(price)} on every screen.</p>
      <p className="mt-4 text-base text-carbon/75">A simplified model using the public menu price.</p>
    </div>
  );
}
