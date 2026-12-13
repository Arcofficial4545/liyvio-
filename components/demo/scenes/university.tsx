import Image from "next/image";
import { BookOpen, CalendarDays, Check, Download, Library, Receipt, Search } from "lucide-react";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Scene } from "../types";

/* Fictional "Northfield University" student portal. The site stays in English; Liyvio speaks Urdu. */

type S = { page: "home" | "courses"; query: string; filtered: boolean; modal: boolean };

const QUERY = "Data Structures";
const courses = [
  { code: "CS-201", name: "Data Structures", credits: 3, target: "course-cs201" },
  { code: "CS-110", name: "Programming Fundamentals", credits: 4 },
  { code: "MA-150", name: "Discrete Mathematics", credits: 3 },
  { code: "CS-230", name: "Database Systems", credits: 3 },
  { code: "EN-101", name: "Academic Writing", credits: 2 },
];

function product(t: number): S {
  const typed = t >= 5.8 ? QUERY.slice(0, Math.max(0, Math.floor((t - 5.8) / 0.06))) : "";
  return { page: t >= 4.6 ? "courses" : "home", query: typed, filtered: t >= 7.4, modal: t >= 9.2 };
}

function NavItem({ label, target, active }: { label: string; target?: string; active?: boolean }) {
  return (
    <span data-target={target} className={cn("rounded-md px-2.5 py-1.5", active ? "bg-action-subtle font-medium text-on-action-subtle" : "text-fg-2")}>
      {label}
    </span>
  );
}

function Portal({ s }: { s: S }) {
  const list = s.filtered ? courses.filter((c) => c.name.toLowerCase().includes(QUERY.toLowerCase())) : courses;
  return (
    <div className="relative flex h-full flex-col bg-canvas text-[13px] text-fg">
      <header className="flex h-14 shrink-0 items-center gap-6 border-b border-line-subtle bg-surface px-6">
        <span className="flex items-center gap-2 font-semibold">
          <span className="grid size-7 place-items-center rounded-md bg-emphasis text-[11px] font-bold text-on-emphasis">N</span>
          Northfield University
        </span>
        <nav className="flex gap-1">
          <NavItem label="Home" active={s.page === "home"} />
          <NavItem label="Courses" target="nav-courses" active={s.page === "courses"} />
          <NavItem label="Fees" />
          <NavItem label="Timetable" />
          <NavItem label="Library" />
        </nav>
        <span className="ms-auto grid size-8 place-items-center rounded-full bg-sunken text-[11px] font-semibold">ZK</span>
      </header>

      {s.page === "home" ? (
        <div className="flex-1 space-y-5 p-6">
          <div className="relative h-36 overflow-hidden rounded-xl">
            <Image src={images.campusBanner.src} alt="" fill sizes="800px" className="object-cover" />
            <div className="absolute inset-0 bg-black/35" />
            <p className="absolute bottom-4 start-5 text-xl font-semibold text-white">Welcome back, Zainab</p>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[
              [BookOpen, "Courses", "Browse and enrol"],
              [Receipt, "Fees", "Vouchers and deadlines"],
              [CalendarDays, "Timetable", "Spring semester"],
              [Library, "Library", "Search the catalogue"],
            ].map(([Icon, title, sub]) => {
              const I = Icon as typeof BookOpen;
              return (
                <div key={title as string} className="rounded-xl border border-line-subtle bg-surface p-4">
                  <I size={18} strokeWidth={1.75} className="text-accent" />
                  <p className="mt-3 font-semibold">{title as string}</p>
                  <p className="mt-0.5 text-[12px] text-fg-3">{sub as string}</p>
                </div>
              );
            })}
          </div>
          <div className="rounded-xl border border-line-subtle bg-surface p-4">
            <p className="font-semibold">Announcements</p>
            <p className="mt-2 text-fg-2">Spring enrolment is open until 10 February.</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 p-6">
          <h3 className="text-lg font-semibold">Course catalogue</h3>
          <p className="text-[12px] text-fg-3">Spring semester · BS Computer Science</p>
          <div data-target="search" className="mt-4 flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3">
            <Search size={15} strokeWidth={1.75} className="text-fg-3" />
            {s.query ? <span>{s.query}</span> : <span className="text-fg-3">Search courses</span>}
            {s.query && s.query.length < QUERY.length && <span className="h-4 w-px bg-fg" />}
          </div>
          <ul className="mt-4 space-y-2">
            {list.map((c) => (
              <li
                key={c.code}
                data-target={c.target}
                className="flex items-center gap-4 rounded-xl border border-line-subtle bg-surface px-4 py-3"
              >
                <span className="font-mono text-[12px] text-fg-3">{c.code}</span>
                <span className="flex-1 font-medium">{c.name}</span>
                <span className="text-[12px] text-fg-3">{c.credits} credit hours</span>
                <span
                  data-target={c.target ? "enroll" : undefined}
                  className={cn("rounded-md px-3 py-1.5 text-[12px] font-medium", c.target ? "bg-action text-on-action" : "border border-line text-fg-2")}
                >
                  Enroll
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {s.modal && (
        <div className="absolute inset-0 grid place-items-center bg-black/30" style={{ animation: "fade-in 240ms var(--ease-out)" }}>
          <div className="w-[360px] rounded-2xl bg-raised p-6 shadow-[var(--shadow-lg)]" style={{ animation: "pop-in 240ms var(--ease-out)" }}>
            <span className="grid size-10 place-items-center rounded-full bg-positive-wash text-positive">
              <Check size={20} strokeWidth={2.25} />
            </span>
            <p className="mt-4 text-[15px] font-semibold">Enrolment request sent</p>
            <p className="mt-1 text-fg-2">CS-201 · Data Structures. Fee due by 15 February.</p>
            <span data-target="voucher" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 font-medium">
              <Download size={14} strokeWidth={1.75} />
              Download fee voucher
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// i18n-review: Urdu lines need a native-speaker review before launch.
export const universityScene: Scene<S> = {
  id: "university",
  language: "ur",
  kind: "University portal",
  langLabel: "اردو",
  visitor: { name: "Zainab", photo: images.visitorUniversity },
  description:
    "A student asks in Urdu to enrol in Data Structures. Liyvio opens the course catalogue on the English portal, searches, clicks Enroll and points to the fee voucher.",
  duration: 17,
  lines: [
    { at: 1.0, who: "visitor", dur: 2.0, text: "مجھے ڈیٹا اسٹرکچرز کے کورس میں داخلہ لینا ہے۔", en: "I want to enrol in the Data Structures course." },
    { at: 3.6, who: "liyvio", dur: 1.6, text: "ضرور! آئیے پہلے کورسز کا صفحہ کھولتے ہیں۔", en: "Sure! Let's open the Courses page first." },
    { at: 8.0, who: "liyvio", dur: 1.6, text: "یہ رہا آپ کا کورس — اب Enroll پر کلک کرتے ہیں۔", en: "Here's your course — now let's click Enroll." },
    { at: 10.4, who: "visitor", dur: 1.4, text: "فیس کب تک جمع کروانی ہے؟", en: "By when do I need to pay the fee?" },
    { at: 12.0, who: "liyvio", dur: 2.2, text: "آخری تاریخ 15 فروری ہے۔ فیس واؤچر یہاں سے ڈاؤن لوڈ کریں۔", en: "The last date is 15 February. Download the fee voucher here." },
  ],
  thinks: [
    [3.2, 0.4],
    [11.6, 0.4],
  ],
  moves: [
    { at: 4.6, target: "nav-courses", click: true, chip: "click · Courses", log: "click · Courses" },
    { at: 5.6, target: "search", click: true, chip: 'type · "Data Structures"', log: 'type · "Data Structures"' },
    { at: 7.4, target: "course-cs201", chip: "found · CS-201" },
    { at: 9.2, target: "enroll", click: true, chip: "click · Enroll", log: "click · Enroll" },
    { at: 12.6, target: "voucher", chip: "hover · Download fee voucher", log: "hover · Fee voucher" },
  ],
  outcomesAt: 13.6,
  outcomes: [
    { kind: "check", title: "Task completed", value: "Enrolment" },
    { kind: "score", title: "Engagement", score: 86, label: "High" },
    { kind: "insight", text: "Fee deadlines are this week's top question → add them to your FAQ" },
  ],
  product,
  url: (s) => (s.page === "home" ? "learn.northfield.edu" : "learn.northfield.edu/courses"),
  Product: Portal,
};
