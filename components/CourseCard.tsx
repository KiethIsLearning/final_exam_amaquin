"use client";

import { useState, useSyncExternalStore } from "react";


interface CourseCardProps {
  id: string;
  code: string;
  title: string;
  units: number;
}

const enrolledUnits = new Map<string, number>();
const listeners = new Set<() => void>();
let searchText = "";

function notifyAll() {
  listeners.forEach((notify) => notify());
}

function reportEnrollment(id: string, units: number, enrolled: boolean) {
  if (enrolled) enrolledUnits.set(id, units);
  else enrolledUnits.delete(id);
  notifyAll();
}

function setSearchText(text: string) {
  searchText = text;
  notifyAll();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getTotal() {
  let total = 0;
  enrolledUnits.forEach((u) => (total += u));
  return total;
}

function getSearchText() {
  return searchText;
}


export function LoadSummary() {
  const total = useSyncExternalStore(subscribe, getTotal, () => 0);

  
  let level = "Light load";
  let color = "bg-[#FFF4CC] text-[#800000]";
  if (total >= 12) {
    level = "Heavy load";
    color = "bg-[#800000] text-[#FFC72C]";
  } else if (total >= 6) {
    level = "Normal load";
    color = "bg-[#FFC72C] text-[#800000]";
  }

  return (
    <div
      className={`mb-6 rounded-xl p-4 text-center font-semibold transition-colors duration-300 ${color}`}
      aria-live="polite"
    >
      Enrolled units: {total} · {level}
    </div>
  );
}


export function SearchBox() {
  const text = useSyncExternalStore(subscribe, getSearchText, () => "");

  return (
    <input
      type="text"
      value={text}
      onChange={(e) => setSearchText(e.target.value)}
      placeholder="Search by course code or title..."
      className="mb-6 min-h-12 w-full rounded-lg border-2 border-[#800000] px-4 py-3 text-gray-900 outline-none focus:border-[#FFC72C]"
    />
  );
}


// ---------- Course card ----------
export default function CourseCard({ id, code, title, units }: CourseCardProps) {
  const [enrolled, setEnrolled] = useState(false);
  const [confirmingDrop, setConfirmingDrop] = useState(false);
  const search = useSyncExternalStore(subscribe, getSearchText, () => "");

  // show the card only if the search text matches its code or title
  const matches = (code + " " + title)
    .toLowerCase()
    .includes(search.toLowerCase().trim());

  function handleClick() {
    if (enrolled) {
      // already enrolled, so ask before dropping
      setConfirmingDrop(true);
    } else {
      setEnrolled(true);
      reportEnrollment(id, units, true);
    }
  }

  function confirmDrop() {
    setEnrolled(false);
    setConfirmingDrop(false);
    reportEnrollment(id, units, false);
  }

  return (
    <div
      className={`flex flex-col justify-between rounded-xl border-2 border-[#800000] bg-white p-5 shadow-sm ${
        matches ? "" : "hidden"
      }`}
    >
      <div>
        <p className="text-sm font-bold text-[#800000]">{code}</p>
        <h2 className="mt-1 text-lg font-semibold text-gray-900">{title}</h2>
        <p className="mt-2 text-gray-600">{units} units</p>
      </div>

      {enrolled && !confirmingDrop && (
        <p className="mt-3 rounded-lg bg-[#FFF4CC] p-2 text-center text-sm font-semibold text-[#800000]">
          You have been successfully Enrolled!
        </p>
      )}

      {confirmingDrop ? (
        <div className="mt-4">
          <p className="mb-2 text-sm font-semibold text-gray-900">
            Do you want to drop out of {code}?
          </p>
          <div className="flex gap-2">
            <button
              onClick={confirmDrop}
              className="min-h-12 flex-1 rounded-lg bg-[#800000] px-3 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[#660000]"
            >
              Yes, Drop
            </button>
            <button
              onClick={() => setConfirmingDrop(false)}
              className="min-h-12 flex-1 rounded-lg border-2 border-[#800000] px-3 py-3 font-semibold text-[#800000] transition-colors duration-300 hover:bg-[#FFF4CC]"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={handleClick}
          className={`mt-4 min-h-12 w-full rounded-lg px-4 py-3 font-semibold transition-colors duration-300 ${
            enrolled
              ? "bg-[#FFC72C] text-[#800000] hover:bg-[#e6b327]"
              : "bg-[#800000] text-white hover:bg-[#660000]"
          }`}
        >
          {enrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
        </button>
      )}
    </div>
  );
}