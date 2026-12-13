import { Check, Play } from "lucide-react";
import type { ReactNode } from "react";
import { LiveOrb } from "@/components/ui/live-pill";

/*
 * 01 / The problem, told as one visit. Omar is on a pricing page at 11:42 pm with one question. The
 * section shows what a website actually hands him today, as the real interface pieces a buyer knows
 * (the form's "we'll get back to you", a calendar with nothing free until Thursday, a six-minute video
 * that never covers his question), then what Liyvio does instead. An illustrative visit, not a statistic.
 *
 * Server component, no JS. Styles: .ps-* in globals.css. Reveal on scroll via data-reveal.
 */

function Today({ shot, what, verdict, i }: { shot: ReactNode; what: string; verdict: string; i: number }) {
  return (
    <li className="ps-today" data-reveal style={{ ["--reveal-i" as string]: i }}>
      <div className="ps-shot" aria-hidden="true">
        {shot}
      </div>
      <p className="ps-what">{what}</p>
      <p className="ps-verdict">{verdict}</p>
    </li>
  );
}

function FormShot() {
  return (
    <div className="ui-form">
      <div className="ui-field">
        <span>Work email</span>
        <span className="ui-input">omar@gulfline.ae</span>
      </div>
      <div className="ui-field">
        <span>How can we help?</span>
        <span className="ui-input ui-area">Does it connect to our CRM?</span>
      </div>
      <div className="ui-sent">
        <Check size={14} strokeWidth={2.5} />
        <span>
          <b>Thanks, Omar.</b> Our team will get back to you within 1–2 business days.
        </span>
      </div>
    </div>
  );
}

/* Monday 14 to Sunday 27 December: nothing free until Thursday 17, and then one slot. */
const weeks = [
  [14, 15, 16, 17, 18, 19, 20],
  [21, 22, 23, 24, 25, 26, 27],
];

function CalendarShot() {
  return (
    <div className="ui-cal">
      <div className="ui-cal-head">
        <span>Book a demo with Sales</span>
        <span>December</span>
      </div>
      <div className="ui-cal-grid">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="ui-cal-dow">
            {d}
          </span>
        ))}
        {weeks.flat().map((d) => (
          <span key={d} className="ui-cal-day" data-today={d === 14 || undefined} data-open={d === 17 || undefined}>
            {d}
          </span>
        ))}
      </div>
      <div className="ui-cal-slot">
        <span>Thu 17 Dec</span>
        <span className="ui-cal-time">3:00 pm</span>
      </div>
    </div>
  );
}

function VideoShot() {
  return (
    <div className="ui-video">
      <div className="ui-video-frame">
        <span className="ui-video-title">Product tour</span>
        <span className="ui-video-play">
          <Play size={18} fill="currentColor" strokeWidth={0} />
        </span>
        <div className="ui-video-bar">
          <span className="ui-video-time">0:47 / 6:12</span>
          <span className="ui-video-track">
            <span />
          </span>
        </div>
      </div>
      <ol className="ui-chapters">
        <li>
          <span>Welcome</span>
          <span>0:00</span>
        </li>
        <li data-on>
          <span>Dashboard tour</span>
          <span>0:45</span>
        </li>
        <li>
          <span>Reports</span>
          <span>2:10</span>
        </li>
        <li>
          <span>Pricing</span>
          <span>4:30</span>
        </li>
      </ol>
    </div>
  );
}

function LiyvioShot() {
  return (
    <div className="ui-call">
      <div className="ui-call-top">
        <LiveOrb active />
        <div>
          <p className="ui-call-name">Liyvio</p>
          <p className="ui-call-status">Speaking, 2 seconds after he asked</p>
        </div>
      </div>
      <p className="ui-call-ar" lang="ar" dir="rtl">
        نعم، يتكامل مع HubSpot وSalesforce. دعني أريك.
      </p>
      <p className="ui-call-tr">“Yes, it connects to HubSpot and Salesforce. Let me show you.”</p>
      <ul className="ui-call-did">
        <li>
          <Check size={14} strokeWidth={2.5} />
          Opened Integrations › CRM on your site
        </li>
        <li>
          <Check size={14} strokeWidth={2.5} />
          Booked a demo with your team, tomorrow 10:00 am
        </li>
      </ul>
    </div>
  );
}

export function ProblemStory() {
  return (
    <>
      <header className="ps-head" data-reveal>
        <h2 id="problem-title" className="ps-title">
          It&rsquo;s 11:42 pm. A buyer has one question. <span>Most websites can&rsquo;t answer it.</span>
        </h2>
        <p className="ps-lead">
          Omar is on your pricing page, ready to buy. He only needs to know if it connects to his CRM. This is what your website gives him today.
        </p>
      </header>

      <ol className="ps-todays">
        <Today i={0} shot={<FormShot />} what="The contact form" verdict="An answer in two business days." />
        <Today i={1} shot={<CalendarShot />} what="The sales call" verdict="First free slot: Thursday." />
        <Today i={2} shot={<VideoShot />} what="The demo video" verdict="Six minutes. Not a word on his CRM." />
      </ol>

      <div className="ps-liyvio" data-reveal>
        <span className="ps-liyvio-glow" aria-hidden="true" />
        <div className="ps-liyvio-copy">
          <p className="ps-what">With Liyvio</p>
          <p className="ps-liyvio-line">He asks out loud. Liyvio answers in two seconds, in Arabic, and opens the page that proves it.</p>
          <p className="ps-liyvio-sub">By 11:49 pm the demo is booked. Nobody on your team was awake.</p>
        </div>
        <div className="ps-liyvio-shot" aria-hidden="true">
          <LiyvioShot />
        </div>
      </div>

      <p className="ps-punch" data-reveal>
        Every hour a buyer waits costs you twice: <strong>the ad spend that brought them in, and often the deal itself.</strong>
      </p>
    </>
  );
}
