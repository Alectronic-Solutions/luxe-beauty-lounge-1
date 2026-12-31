"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CONTACT_INFO, SERVICES } from "@/lib/constants";
import { ThankYouModal } from "@/components/ui/ThankYouModal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];



/* ── Floating label field wrapper ── */
function FloatField({
  label,
  id,
  hasValue,
  children,
}: {
  label: string;
  id: string;
  hasValue?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`field-float${hasValue ? " has-value" : ""}`}>
      {children}
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

/* ── Custom select chevron ── */
const SelectChevron = () => (
  <svg
    width="10"
    height="6"
    viewBox="0 0 10 6"
    fill="none"
    className="absolute right-0 bottom-3 pointer-events-none text-ivory"
    aria-hidden
  >
    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function BookingCTA() {
  const [serviceVal, setServiceVal] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
    <section
      className="relative overflow-hidden section-py"
      style={{ background: "#1C0B2E" }}
      aria-label="Book an appointment"
      data-hide-float
    >
      {/* Ambient glow, keeps it from feeling flat */}

      <div className="container-luxury relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-24 items-start">

          {/* ═══════════════════════════════════════
              LEFT, Editorial text + contact info
          ═══════════════════════════════════════ */}
          <motion.div
          >

            {/* Headline */}
            <motion.h2
              className="font-display text-ivory leading-[1.06] text-balance"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              Ask for a time
            </motion.h2>

            {/* Supporting text */}
            <motion.p
              className="mt-6 font-body text-ivory leading-[1.8] max-w-md"
              style={{ fontSize: "clamp(0.9rem, 1.1vw, 1rem)" }}
            >
              Send us a message and we&apos;ll reach out within one business day
              to confirm your appointment and answer any questions.
            </motion.p>

            {/* ── Contact info, two-row layout ── */}
            <motion.div
              className="mt-10 sm:mt-12"
            >
              {/* Thin top rule */}
              <div className="h-px bg-ivory/10 mb-8" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {/* Phone */}
                <div>
                  <p className="font-body text-[0.95rem] text-rose-gold mb-2">
                    Phone
                  </p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-block py-1 font-body text-sm text-ivory hover:text-ivory transition-colors duration-300"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>

                {/* Email */}
                <div>
                  <p className="font-body text-[0.95rem] text-rose-gold mb-2">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-block py-1 font-body text-sm text-ivory hover:text-ivory transition-colors duration-300 break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>

                {/* Area (street address is shared on confirmation) */}
                <div>
                  <p className="font-body text-[0.95rem] text-rose-gold mb-2">
                    Location
                  </p>
                  <p className="font-body text-sm text-ivory leading-relaxed">
                    {CONTACT_INFO.area}
                  </p>
                  <p className="font-body text-[0.95rem] text-ivory leading-relaxed mt-1">
                    Private studio, address sent with your confirmation.
                  </p>
                </div>

                {/* Hours */}
                <div>
                  <p className="font-body text-[0.95rem] text-rose-gold mb-2">
                    Hours
                  </p>
                  <div className="font-body text-sm text-ivory leading-relaxed space-y-0.5">
                    <p>{CONTACT_INFO.hours.weekday}</p>
                    <p>{CONTACT_INFO.hours.saturday}</p>
                    <p>{CONTACT_INFO.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ═══════════════════════════════════════
              RIGHT, Form
          ═══════════════════════════════════════ */}
          <motion.div
            transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
          >
            {/* Subtle inset card, slightly lighter plum to lift from bg */}
            <div
              className="rounded-[24px] p-6 sm:p-8 lg:p-10"
              style={{
                background: "rgba(255,255,255,0.035)",
                border: "1px solid rgba(200,149,108,0.14)",
                boxShadow: "inset 0 1px 0 rgba(245,230,200,0.05)",
              }}
            >
              {/* Form heading */}
              <p className="font-body text-[0.95rem] text-ivory mb-8">
                Your details
              </p>

              <form
                className="space-y-7"
                onSubmit={(e) => {
                  // Demo build: native validation runs first, then we show the
                  // confirmation instead of posting to FormSubmit.
                  e.preventDefault();
                  e.currentTarget.reset();
                  setServiceVal("");
                  setModalOpen(true);
                }}
              >

                {/* Name + Phone, 2-col */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <FloatField label="Name *" id="b-name">
                    <input id="b-name" type="text" name="name" required autoComplete="name" placeholder=" " />
                  </FloatField>
                  <FloatField label="Phone" id="b-phone">
                    <input id="b-phone" type="tel" name="phone" autoComplete="tel" placeholder=" " />
                  </FloatField>
                </div>

                {/* Email */}
                <FloatField label="Email Address *" id="b-email">
                  <input id="b-email" type="email" name="email" required autoComplete="email" placeholder=" " />
                </FloatField>

                {/* Service select, needs has-value class when chosen */}
                <FloatField label="Service of Interest" id="b-service" hasValue={!!serviceVal}>
                  <div className="relative">
                    <select
                      id="b-service"
                      name="service"
                      value={serviceVal}
                      onChange={(e) => setServiceVal(e.target.value)}
                      className="pr-6"
                    >
                      <option value="" disabled />
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>{s.name}</option>
                      ))}
                      <option value="Not sure yet">Not sure yet, I&apos;d like a consultation</option>
                    </select>
                    <SelectChevron />
                  </div>
                </FloatField>

                {/* Preferred timing */}
                <FloatField label="Preferred Days / Times" id="b-timing">
                  <input id="b-timing" type="text" name="preferred_time" placeholder=" " />
                </FloatField>

                {/* Message */}
                <FloatField label="Message" id="b-message">
                  <textarea id="b-message" name="message" rows={3} placeholder=" " style={{ lineHeight: "1.7", resize: "none" }} />
                </FloatField>

                {/* Thin rule before submit */}
                <div className="h-px bg-ivory/8 mt-2" />

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-primary w-full py-4 justify-center text-[0.95rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                >
                  Send Inquiry
                  <span className="ml-2" aria-hidden>→</span>
                </button>

                <p className="text-center font-body text-[0.95rem] text-ivory ">
                  We respond to all inquiries within one business day.
                </p>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
    <ThankYouModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
