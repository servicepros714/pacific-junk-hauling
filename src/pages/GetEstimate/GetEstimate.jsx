import { useState } from "react";
import MinimalHeader from "../../components/Header/MinimalHeader";
import business from "../../data/business";
import styles from "./GetEstimate.module.css";

const JUNK_TYPES = [
  { id: "furniture", title: "Furniture", description: "Couches, tables, mattresses, and more" },
  { id: "appliances", title: "Appliances", description: "Fridges, washers, dryers, ovens" },
  { id: "yard", title: "Yard Waste", description: "Branches, dirt, green waste, debris" },
  { id: "construction", title: "Construction Debris", description: "Drywall, lumber, tile, remodel scraps" },
];

const STEP_LABELS = ["Location", "Junk Type", "Your Info"];

export default function GetEstimate() {
  const [step, setStep] = useState(1);
  const [inServiceArea, setInServiceArea] = useState(null);
  const [junkTypes, setJunkTypes] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const toggleJunkType = (id) => {
    setJunkTypes((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  const canProceedStep1 = inServiceArea !== null;
  const canProceedStep2 = junkTypes.length > 0;
  const canSubmit = form.name.trim() && form.phone.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    // Wire this up to your lead-capture endpoint / CRM
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <MinimalHeader />

      <div className={`container ${styles.wrap}`}>
        <div className={styles.badgeWrap}>
          <span className={styles.badgeIcon} aria-hidden="true">✓</span>
          <span className={styles.badgeText}>Free, No-Obligation Estimate</span>
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={3}
          aria-valuenow={step}
          aria-label={`Step ${step} of 3: ${STEP_LABELS[step - 1]}`}
        >
          {STEP_LABELS.map((label, i) => {
            const idx = i + 1;
            const state = idx < step ? styles.dotDone : idx === step ? styles.dotActive : styles.dotUpcoming;
            return (
              <div key={label} className={styles.progressStep}>
                <span className={`${styles.dot} ${state}`}>{idx < step ? "✓" : idx}</span>
                <span className={styles.progressLabel}>{label}</span>
                <span className={styles.srOnly}>
                  {idx < step ? "Completed: " : idx === step ? "Current step: " : "Upcoming: "}
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        <div className={styles.wizardCard}>
          {submitted ? (
            <div className={styles.success}>
              <span className={styles.successIcon} aria-hidden="true">✓</span>
              <h1 className={styles.successTitle}>Thanks, {form.name.split(" ")[0]}!</h1>
              <p className={styles.successText}>
                We've got your request. A member of the {business.name} team will call you at{" "}
                <strong>{form.phone}</strong> shortly to confirm your free estimate.
              </p>
              <a href={business.phoneHref} className={`btn btn-primary ${styles.successCta}`}>
                Or Call Us Now: {business.phone}
              </a>
            </div>
          ) : (
            <>
              {step === 1 && (
                <section>
                  <h1 className={styles.stepTitle}>Are you located in {business.primaryServiceArea}?</h1>
                  <p className={styles.stepSub}>This helps us confirm service availability and pricing.</p>

                  <div className={styles.optionRow}>
                    <button
                      type="button"
                      className={`${styles.wizardOption} ${inServiceArea === true ? styles.wizardOptionSelected : ""}`}
                      onClick={() => setInServiceArea(true)}
                    >
                      <span
                        className={`${styles.checkbox} ${inServiceArea === true ? styles.checkboxChecked : ""}`}
                        aria-hidden="true"
                      >
                        {inServiceArea === true ? "✓" : ""}
                      </span>
                      <span className={styles.wizardOptionContent}>
                        <span className={styles.optionLabel}>Yes</span>
                        <span className={styles.optionSublabel}>I'm within the service area</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`${styles.wizardOption} ${inServiceArea === false ? styles.wizardOptionSelected : ""}`}
                      onClick={() => setInServiceArea(false)}
                    >
                      <span
                        className={`${styles.checkbox} ${inServiceArea === false ? styles.checkboxChecked : ""}`}
                        aria-hidden="true"
                      >
                        {inServiceArea === false ? "✓" : ""}
                      </span>
                      <span className={styles.wizardOptionContent}>
                        <span className={styles.optionLabel}>No</span>
                        <span className={styles.optionSublabel}>I'm outside the area</span>
                      </span>
                    </button>
                  </div>

                  <div className={`${styles.distanceNotice} ${inServiceArea === false ? styles.distanceNoticeVisible : ""}`}>
                    No problem — we may still be able to help. A small distance fee may apply outside{" "}
                    {business.primaryServiceArea}. We'll confirm before any work begins.
                  </div>
                </section>
              )}

              {step === 2 && (
                <section>
                  <h1 className={styles.stepTitle}>What do you need hauled?</h1>
                  <p className={styles.stepSub}>Select all that apply.</p>

                  <div className={styles.junkGrid}>
                    {JUNK_TYPES.map((t) => {
                      const selected = junkTypes.includes(t.id);
                      return (
                        <button
                          type="button"
                          key={t.id}
                          className={`${styles.wizardOption} ${selected ? styles.wizardOptionSelected : ""}`}
                          onClick={() => toggleJunkType(t.id)}
                        >
                          <span className={`${styles.checkbox} ${selected ? styles.checkboxChecked : ""}`} aria-hidden="true">
                            {selected ? "✓" : ""}
                          </span>
                          <span className={styles.wizardOptionContent}>
                            <span className={styles.optionLabel}>{t.title}</span>
                            <span className={styles.optionSublabel}>{t.description}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {step === 3 && (
                <section>
                  <h1 className={styles.stepTitle}>You're almost done!</h1>
                  <p className={styles.stepSub}>Almost there — we'll be in touch shortly to finalize your free estimate.</p>

                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="name">Name</label>
                    <input
                      id="name"
                      className={styles.input}
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Jane Smith"
                      required
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      className={styles.input}
                      type="tel"
                      inputMode="numeric"
                      value={form.phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        let formatted = digits;
                        if (digits.length > 6) {
                          formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
                        } else if (digits.length > 3) {
                          formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
                        } else if (digits.length > 0) {
                          formatted = `(${digits}`;
                        }
                        setForm((f) => ({ ...f, phone: formatted }));
                      }}
                      placeholder="(949) 000-0000"
                      required
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="description">What are you looking to have removed?</label>                    <textarea
                      id="description"
                      className={styles.textarea}
                      value={form.description}
                      onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                      placeholder="E.g. old couch, mattress, and a few boxes in the garage"
                      rows={4}
                    />
                  </div>
                </section>
              )}
            </>
          )}

          {!submitted && (
            <div className={styles.wizardCardFooter}>
              {step > 1 ? (
                <button type="button" className={styles.backBtn} onClick={() => setStep((s) => s - 1)}>
                  Back
                </button>
              ) : (
                <span />
              )}

              {step < 3 && (
                <button
                  type="button"
                  className={styles.nextBtn}
                  disabled={step === 1 ? !canProceedStep1 : !canProceedStep2}
                  onClick={() => setStep((s) => s + 1)}
                >
                  Next
                </button>
              )}

              {step === 3 && (
                <button type="button" className={styles.nextBtn} disabled={!canSubmit} onClick={handleSubmit}>
                  GET YOUR QUOTE
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
