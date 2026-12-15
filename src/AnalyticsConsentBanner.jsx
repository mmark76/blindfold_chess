import React, { useEffect, useRef, useState } from "react";

const COPY = {
  en: {
    title: "Cookie-less analytics",
    details: "Analytics information",
    text: "No analytics cookies are used. Only aggregate visit counts by UTC hour, domain, and country are recorded solely so the administrator can understand overall traffic. No identifiers, page paths, referrers, device data, or in-app actions are collected.",
    close: "Close analytics information",
  },
  el: {
    title: "Analytics χωρίς cookies",
    details: "Πληροφορίες analytics",
    text: "Δεν χρησιμοποιούνται cookies analytics. Καταγράφονται μόνο συγκεντρωτικοί αριθμοί επισκέψεων ανά ώρα UTC, domain και χώρα, αποκλειστικά για να κατανοεί ο διαχειριστής τη συνολική επισκεψιμότητα. Δεν συλλέγονται αναγνωριστικά, διαδρομές σελίδων, referrers, δεδομένα συσκευής ή ενέργειες μέσα στην εφαρμογή.",
    close: "Κλείσιμο πληροφοριών analytics",
  },
};

export default function AnalyticsConsentBanner({
  forceOpen = false,
  showDetails = false,
  language = "en",
  onClose,
}) {
  const [expanded, setExpanded] = useState(false);
  const titleRef = useRef(null);
  const detailsVisible = expanded || showDetails;

  useEffect(() => {
    if (forceOpen && detailsVisible) titleRef.current?.focus({ preventScroll: true });
    if (!forceOpen) setExpanded(false);
  }, [detailsVisible, forceOpen]);

  if (!forceOpen) return null;

  const copy = COPY[language] || COPY.en;

  return (
    <aside
      aria-label={copy.title}
      data-expanded={detailsVisible}
      className="analytics-consent"
      role="dialog"
    >
      <button
        aria-controls="analytics-consent-copy"
        aria-expanded={detailsVisible}
        className="analytics-consent-details"
        onClick={() => setExpanded(true)}
        type="button"
      >
        {copy.details}
      </button>

      <div className="analytics-consent-copy" id="analytics-consent-copy">
        <h2 ref={titleRef} tabIndex={-1}>{copy.title}</h2>
        <p>{copy.text}</p>
      </div>

      <div className="analytics-consent-actions">
        <button
          aria-label={copy.close}
          className="analytics-consent-close"
          onClick={() => onClose?.()}
          title={copy.close}
          type="button"
        >
          ×
        </button>
      </div>
    </aside>
  );
}
