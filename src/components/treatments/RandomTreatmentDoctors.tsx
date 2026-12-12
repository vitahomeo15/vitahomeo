"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { doctors, Doctor } from "@/data/doctorsData";

interface RandomTreatmentDoctorsProps {
  /** Condition phrase used in image alt text and WhatsApp booking message. */
  conditionLabel: string;
  /** Layout variant: 3-column grid (default) or stacked horizontal cards. */
  variant?: "grid" | "list";
  /** Card surface color to contrast with the parent section background. */
  cardTone?: "white" | "soft";
  /** Maximum number of random doctors to show (defaults to 3). */
  count?: number;
  /** Label for the directory CTA button below the cards. */
  exploreLabel?: string;
}

/**
 * Returns up to `count` randomly selected doctors using Fisher-Yates shuffle.
 */
function pickRandomDoctors(list: Doctor[], count: number): Doctor[] {
  const pool = [...list];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

/**
 * Shared "Meet Our Doctors" grid/list for treatment pages.
 * Displays 3 randomly chosen verified practitioners and an "Explore More Doctors" CTA.
 * Use this component on all current and future treatment pages.
 */
export function RandomTreatmentDoctors({
  conditionLabel,
  variant = "grid",
  cardTone = "white",
  count = 3,
  exploreLabel = "Explore More Doctors",
}: RandomTreatmentDoctorsProps) {
  // Initialize deterministically for SSR/SSG, then randomize on client mount to avoid hydration mismatch.
  const [selectedDoctors, setSelectedDoctors] = useState<Doctor[]>(() =>
    doctors.slice(0, Math.min(count, doctors.length))
  );

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setSelectedDoctors(pickRandomDoctors(doctors, count));
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [count]);

  const cardSurfaceClass =
    cardTone === "soft"
      ? "bg-[#F8FAF7] dark:bg-[#141e14]"
      : "bg-white dark:bg-[#141e14]";

  const profileBtnSurfaceClass =
    cardTone === "soft"
      ? "bg-white dark:bg-black/30 border border-line-custom dark:border-[#1d2a1a]"
      : "bg-bg-soft dark:bg-black/30";

  return (
    <div className="space-y-8">
      {variant === "list" ? (
        <div className="space-y-6">
          {selectedDoctors.map((doc: Doctor) => (
            <div
              key={doc.slug}
              className={`${cardSurfaceClass} border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-brand/40 transition-all`}
            >
              <div className="flex items-start gap-5">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shrink-0 border-2 border-line-custom">
                  <Image
                    src={doc.image}
                    alt={`${doc.name}, verified practitioner for ${conditionLabel} at VitaHomeo`}
                    fill
                    sizes="96px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                    {doc.practitionerClassification || "Verified Practitioner"}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                    {doc.name}
                  </h4>
                  <p className="text-sm font-semibold text-brand-dark dark:text-brand">
                    {doc.degree}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-text dark:text-[#9bb299] font-medium">
                    {doc.registration_number
                      ? `Council Reg. No. ${doc.registration_number}`
                      : doc.registration_authority || "State Medical Board Registered"}
                  </p>
                  <p className="text-sm text-body-text dark:text-[#c4d4be] pt-1">
                    Experience: <strong>{doc.experience || "Senior Clinical Practice"}</strong> | Fee:{" "}
                    <strong className="text-brand">₹{doc.fee || "999"}</strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
                <Link
                  href={`/doctors/${doc.slug}`}
                  className="px-6 py-3 text-center text-sm font-bold border-2 border-line-custom dark:border-[#1d2a1a] rounded-button text-ink dark:text-white hover:border-brand hover:text-brand transition-colors"
                >
                  View Full Profile
                </Link>
                <a
                  href={`https://wa.me/917765991145?text=${encodeURIComponent(
                    `Hi VitaHomeo! I would like to book a consultation with ${doc.name} for ${conditionLabel}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 text-center text-sm font-bold bg-brand hover:bg-brand-hover text-white rounded-button shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book Consultation
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedDoctors.map((doc: Doctor) => (
            <div
              key={doc.slug}
              className={`${cardSurfaceClass} border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs hover:border-brand/40 transition-all flex flex-col justify-between group`}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden relative shrink-0 border border-line-custom dark:border-[#1d2a1a]">
                    <Image
                      src={doc.image}
                      alt={`${doc.name}, verified practitioner for ${conditionLabel} at VitaHomeo`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink dark:text-white text-lg font-display">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-brand font-semibold">
                      {doc.specialty}
                    </p>
                    <p className="text-xs text-muted-text dark:text-[#7f997c] mt-0.5">
                      {doc.experience}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] text-xs text-body-text dark:text-[#aebba8] space-y-1">
                  <p>
                    <strong>Degree:</strong> {doc.degree}
                  </p>
                  {doc.registration_number && (
                    <p>
                      <strong>Registration:</strong> {doc.registration_authority} (Reg.{" "}
                      {doc.registration_number})
                    </p>
                  )}
                  <p>
                    <strong>Location:</strong> {doc.location}
                  </p>
                </div>
              </div>

              <div className="pt-6 space-y-2">
                <Link
                  href={`/doctors/${doc.slug}`}
                  className={`w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-button text-xs font-bold text-brand-dark dark:text-white ${profileBtnSurfaceClass} hover:bg-brand/10 transition-colors`}
                >
                  View Doctor Profile
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`https://wa.me/917765991145?text=${encodeURIComponent(
                    `Hi VitaHomeo! I would like to book a consultation with ${doc.name} for ${conditionLabel}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-button text-xs font-bold text-white bg-brand hover:bg-brand-hover transition-colors shadow-button-premium"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Book Consultation (₹{doc.fee || "999"})
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pt-2 text-center">
        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 px-8 py-4 bg-brand hover:bg-brand-hover text-white font-bold text-base rounded-button shadow-button-premium hover:scale-[1.01] transition-all"
        >
          <span>{exploreLabel}</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
