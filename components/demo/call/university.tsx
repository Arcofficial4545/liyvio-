import { Check, Download, Search } from "lucide-react";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Scene, SiteFrame } from "./types";

/*
 * University: Zainab needs to enrol in Data Structures on the "Northfield" student portal (made up).
 * Liyvio finds the course, she switches to Urdu, and Liyvio enrols her and opens the fee voucher.
 */
const QUERY = "Data Structures";
const TYPE_FROM = 8.1;
const TYPE_TO = 9.3;

export const universityScene: Scene = {
  id: "university",
  domain: "portal.northfield.edu",
  caller: { name: "Zainab", place: "Lahore", image: images.visitorUniversity.src },
  second: "ur",
  switchAt: 12.6,
  loop: 25,
  rest: 19.0,
  lines: [
    { who: "agent", at: 1.0, end: 3.2, text: "Hi, I'm Liyvio, Northfield's AI guide. How can I help?" },
    { who: "caller", at: 3.5, end: 5.3, text: "I need to enrol in Data Structures." },
    { who: "agent", at: 5.6, end: 7.8, text: "Sure. Let's find it in Courses." },
    { who: "agent", at: 9.6, end: 11.2, text: "Here it is: CS201, Data Structures." },
    { who: "caller", at: 11.8, end: 13.8, lang: "ur", text: "فیس واؤچر کہاں سے ملے گا؟", tr: "Where do I get the fee voucher?" },
    { who: "agent", at: 14.2, end: 16.4, lang: "ur", text: "پہلے داخلہ کرتے ہیں، پھر واؤچر بن جائے گا۔", tr: "First we enrol, then the voucher is created." },
    { who: "agent", at: 16.8, end: 18.8, lang: "ur", text: "یہ رہا آپ کا فیس واؤچر۔", tr: "Here's your fee voucher." },
    { who: "caller", at: 19.2, end: 20.4, lang: "ur", text: "بہت شکریہ!", tr: "Thank you so much!" },
    { who: "agent", at: 20.8, end: 23.0, lang: "ur", text: "آخری تاریخ واؤچر پر لکھی ہے۔", tr: "The due date is printed on the voucher." },
  ],
  moves: [
    { at: 6.0, target: "nav-courses", click: true },
    { at: 7.2, target: "search", click: true },
    { at: 9.4, target: "course-cs201" },
    { at: 14.3, target: "enroll", click: true },
    { at: 16.9, target: "voucher", click: true },
  ],
  highlights: [
    { from: 10.1, to: 11.8, target: "course-cs201" },
    { from: 15.2, to: 16.9, target: "voucher-banner" },
  ],
  actions: [
    { at: 0.6, text: "Call answered" },
    { at: 6.9, text: "Opened Courses" },
    { at: 9.3, text: "Searched “Data Structures”" },
    { at: 12.6, text: "Heard Urdu, switched language" },
    { at: 15.2, text: "Enrolled in CS201" },
    { at: 17.8, text: "Opened the fee voucher" },
    { at: 21.0, text: "Task done · no helpdesk ticket", positive: true },
  ],
  chapters: [
    { at: 0, label: "Answers instantly", desc: "Picks up the moment a student asks." },
    { at: 5.6, label: "Finds the course", desc: "Opens Courses and searches for it." },
    { at: 11.8, label: "Switches to Urdu", desc: "Hears Urdu, carries on in Urdu." },
    { at: 14.2, label: "Finishes the task", desc: "Enrols and opens the fee voucher." },
  ],
  pages: [
    { at: 0, id: "home", path: "/" },
    { at: 6.9, id: "courses", path: "/courses" },
  ],
  flags: { enrolled: 15.2, voucher: 17.8 },
  Site,
};

function Site({ f }: { f: SiteFrame }) {
  return (
    <div className="flex h-full flex-col text-[13px]">
      <div className="flex h-14 shrink-0 items-center gap-6 border-b border-line-subtle px-7">
        <span className="flex items-center gap-2 text-[14px] font-semibold tracking-[-0.01em]">
          <span className="grid size-6 place-items-center rounded-md bg-chart-4 text-[12px] font-bold text-on-action">N</span>
          Northfield University
        </span>
        <span className="flex items-center gap-1">
          {(["Dashboard", "Courses", "Fees", "Timetable"] as const).map((label) => {
            const active = (label === "Dashboard" && f.page === "home") || (label === "Courses" && f.page === "courses");
            return (
              <span
                key={label}
                data-target={label === "Courses" ? "nav-courses" : undefined}
                className={cn("hl-target rounded-md px-2 py-1", active ? "font-medium text-fg" : "text-fg-2")}
              >
                {label}
              </span>
            );
          })}
        </span>
        <span className="ms-auto flex items-center gap-2 text-[12px]">
          <span className="grid size-7 place-items-center rounded-full bg-sunken text-[11px] font-semibold">ZA</span>
          Zainab A.
        </span>
      </div>
      <div key={f.page} className="call-page-in relative min-h-0 flex-1">
        {f.page === "home" ? <HomePage /> : <CoursesPage f={f} />}
      </div>
    </div>
  );
}

function HomePage() {
  const cards = [
    { title: "Enrolment", body: "Open · closes Friday", tone: "bg-info-wash text-info" },
    { title: "Fees", body: "Voucher pending", tone: "bg-warning-wash text-warning" },
    { title: "Next class", body: "MA210 · 11:00", tone: "bg-sunken text-fg-2" },
  ];
  return (
    <div className="px-8 pt-7">
      <p className="text-[26px] font-semibold tracking-[-0.02em]">Welcome back, Zainab</p>
      <p className="mt-1 text-[14px] text-fg-2">Spring semester · BS Computer Science</p>
      <div className="mt-5 rounded-xl bg-info-wash px-4 py-3 text-[12.5px] text-info">Course enrolment for the new semester is open.</div>
      <div className="mt-5 grid grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.title} className="rounded-2xl border border-line p-4">
            <p className="font-semibold">{c.title}</p>
            <span className={cn("mt-3 inline-flex rounded-full px-2.5 py-1 text-[11.5px] font-medium", c.tone)}>{c.body}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl border border-line p-4">
        <p className="font-semibold">Announcements</p>
        <p className="mt-2 text-[12.5px] text-fg-2">Library hours are extended during exam week.</p>
      </div>
    </div>
  );
}

const courses = [
  { code: "CS101", title: "Introduction to Programming", credits: 3, seats: 12 },
  { code: "CS201", title: "Data Structures", credits: 3, seats: 8 },
  { code: "CS202", title: "Data Structures Lab", credits: 1, seats: 15 },
  { code: "MA210", title: "Linear Algebra", credits: 3, seats: 20 },
  { code: "EN105", title: "Academic Writing", credits: 2, seats: 31 },
];

function CoursesPage({ f }: { f: SiteFrame }) {
  const typed = QUERY.slice(0, Math.round(Math.min(1, Math.max(0, (f.t - TYPE_FROM) / (TYPE_TO - TYPE_FROM))) * QUERY.length));
  const done = typed === QUERY;
  const list = done ? courses.filter((c) => c.title.startsWith(QUERY)) : courses;
  const enrolled = f.on("enrolled");
  return (
    <div className="px-8 pt-6">
      <p className="text-[26px] font-semibold tracking-[-0.02em]">Courses</p>
      <span data-target="search" className="hl-target mt-4 flex h-10 items-center gap-2 rounded-xl border border-line px-3.5">
        <Search size={15} strokeWidth={2} className="text-fg-3" />
        {typed ? <span>{typed}</span> : <span className="text-fg-3">Search by course name or code</span>}
        {f.t >= TYPE_FROM && !done && <span className="call-caret h-4 w-px bg-fg" />}
      </span>
      {enrolled && (
        <div data-hl={f.hl === "voucher-banner"} className="hl-target call-pop mt-4 flex items-center gap-3 rounded-xl bg-positive-wash px-4 py-2.5 text-[12.5px]">
          <Check size={15} strokeWidth={2.5} className="text-positive" />
          <span className="flex-1">Enrolled in CS201. Your fee voucher is ready.</span>
          <span data-target="voucher" className="rounded-lg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">View voucher</span>
        </div>
      )}
      <ul className="mt-4 divide-y divide-line-subtle rounded-2xl border border-line">
        {list.map((c) => {
          const main = c.code === "CS201";
          return (
            <li
              key={c.code}
              data-target={main ? "course-cs201" : undefined}
              data-hl={main && f.hl === "course-cs201"}
              className="hl-target flex items-center gap-4 rounded-xl px-4 py-3"
            >
              <span className="t-mono w-12 text-[12px] text-fg-3">{c.code}</span>
              <span className="flex-1 font-medium">{c.title}</span>
              <span className="w-20 text-[12px] text-fg-3">{c.credits} credits</span>
              <span className="w-16 text-[12px] text-fg-3">{c.seats} seats</span>
              {main && enrolled ? (
                <span className="inline-flex w-[84px] items-center justify-center gap-1 rounded-lg bg-positive-wash py-1.5 text-[12px] font-semibold text-positive">
                  <Check size={13} strokeWidth={2.5} /> Enrolled
                </span>
              ) : (
                <span
                  data-target={main ? "enroll" : undefined}
                  className="w-[84px] rounded-lg border border-line py-1.5 text-center text-[12px] font-semibold"
                >
                  Enrol
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {f.on("voucher") && (
        <div className="call-page-in absolute inset-0 grid place-items-center call-scrim">
          <div className="call-pop w-[340px] rounded-2xl border border-line bg-canvas p-6 shadow-lg">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-fg-3">Fee voucher</p>
            <p className="mt-1 text-[16px] font-semibold">Northfield University</p>
            <dl className="mt-4 space-y-2 text-[12.5px]">
              {[
                ["Student", "Zainab A."],
                ["Course", "CS201 Data Structures"],
                ["Amount", "PKR 42,500"],
                ["Due", "Friday"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-fg-3">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <span className="mt-5 flex h-9 items-center justify-center gap-2 rounded-lg bg-chart-4 text-[12.5px] font-semibold text-on-action">
              <Download size={14} strokeWidth={2} /> Download PDF
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
