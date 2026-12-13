import type { ReactNode } from "react";
import { scenes } from "@/components/demo/call";
import type { Lang, SceneId } from "@/components/demo/call/types";
import { DiscoverVignette, EvaluateVignette, GetStartedVignette, LeadScoreVignette, SearchVignette } from "@/components/vignettes";
import {
  CartVignette,
  CompareVignette,
  LmsVignette,
  OrderHelpVignette,
  RecommendVignette,
  UrduExplainVignette,
  VoucherVignette,
} from "@/components/vignettes/more";
import { images, type ImageAsset } from "@/lib/images";

export type Domain = "saas" | "ecommerce" | "education";
export const domains: Domain[] = ["saas", "ecommerce", "education"];

type Item = { title: string; body: string };

export type Solution = {
  domain: Domain;
  chip: string;
  metaTitle: string;
  description: string;
  title: string;
  lead: string;
  scene: SceneId;
  image: ImageAsset;
  pains: Item[];
  jobs: (Item & { media: ReactNode })[];
  note?: string;
  /** The same call the demo above plays, so transcript and animation always match. */
  conversation: { visitor: string; lines: { who: "visitor" | "liyvio"; text: string; lang: Lang; en?: string }[] };
  kpis: Item[];
  setup: Item[];
  faq: { id: string; q: string; a: string }[];
};

const conversation = (id: SceneId): Solution["conversation"] => ({
  visitor: scenes[id].caller.name,
  lines: scenes[id].lines.map((l) => ({ who: l.who === "caller" ? "visitor" : "liyvio", text: l.text, lang: l.lang ?? "en", en: l.tr })),
});

export const solutions: Record<Domain, Solution> = {
  saas: {
    domain: "saas",
    chip: "SaaS & software",
    metaTitle: "Liyvio for SaaS",
    description: "Show every trial visitor their own use case on your real product, live, and get a scored lead after every call.",
    title: "Show every trial visitor their use case, live.",
    lead: "Liyvio gives prospects a guided tour of your real product, answers their questions out loud and hands you a scored lead when the call ends.",
    scene: "saas",
    image: images.solutionSaas,
    pains: [
      { title: "Generic demo videos", body: "One recording for every prospect. Nobody sees their own use case, and doubts go unanswered." },
      { title: "Follow-ups take days", body: "By the time sales replies, interested visitors have moved on to the next tab." },
      { title: "Trial users stall at setup", body: "People sign up, get stuck on the first steps and quietly never come back." },
    ],
    jobs: [
      { title: "Discovery tours", body: "A short tour of the features that match what the visitor said.", media: <DiscoverVignette /> },
      { title: "Evaluation deep-dives", body: "Their scenario, run on your real product, with plans compared.", media: <EvaluateVignette /> },
      { title: "Onboarding walkthroughs", body: "First steps done together, clicking and filling in on the real app.", media: <GetStartedVignette /> },
      { title: "Lead scoring and HubSpot sync", body: "A score, a summary and the recording, in your CRM after the call.", media: <LeadScoreVignette /> },
    ],
    conversation: conversation("saas"),
    kpis: [
      { title: "Visitor to trial", body: "Share of visitors who start a trial after a session, compared with visitors who don't." },
      { title: "Trial to paid", body: "Share of trial users who convert, with and without an onboarding walkthrough." },
      { title: "Time to first value", body: "How long new users take to reach their first meaningful result in your product." },
      { title: "Sales hours saved", body: "First demos your team no longer needs to run by hand." },
    ],
    setup: [
      { title: "Paste your URL", body: "Liyvio reads your public product pages, docs and pricing as a first draft." },
      { title: "Review and add a demo account", body: "Correct the draft, add use cases and give Liyvio a sandbox login to show." },
      { title: "Publish", body: "Add one line to your site, or put the session link in trial emails." },
    ],
    faq: [
      { id: "login", q: "Can Liyvio show the inside of our app?", a: "Yes, on a demo or sandbox account you provide. It never asks visitors for their passwords." },
      { id: "roadmap", q: "Will it promise features we haven't built?", a: "No. It only shows what's on your live product and in your approved knowledge base." },
      { id: "crm", q: "Does it work with our CRM?", a: "HubSpot first, Salesforce next. Contact, summary and score are pushed after each session." },
      { id: "pricing", q: "What if a prospect asks for a custom deal?", a: "Liyvio shares your published pricing and hands custom requests to your team." },
      { id: "impact", q: "How do we measure impact?", a: "Compare conversion for visitors with and without a session. The dashboard tracks sessions, scores and completed tasks." },
    ],
  },
  ecommerce: {
    domain: "ecommerce",
    chip: "Online stores",
    metaTitle: "Liyvio for online stores",
    description: "A live shop assistant that filters, compares and adds to cart while it answers shoppers out loud. Checkout always stays with the shopper.",
    title: "The shop assistant your online store never had.",
    lead: "Liyvio helps shoppers find, compare and choose, filtering and adding to cart while it answers their questions out loud. Checkout always stays with the shopper.",
    scene: "store",
    image: images.solutionEcommerce,
    pains: [
      { title: "No one to ask", body: "Shoppers with one question leave instead of digging through product pages." },
      { title: "Comparing is hard", body: "Specs are spread across tabs, so choosing takes too long." },
      { title: "Carts get abandoned", body: "Doubts about fit, delivery or returns stop people at the last step." },
    ],
    jobs: [
      { title: "Needs-based recommendations", body: "Liyvio turns what the shopper says into filters and shows the best matches.", media: <RecommendVignette /> },
      { title: "Side-by-side comparisons", body: "The specs that matter to this shopper, in one view.", media: <CompareVignette /> },
      { title: "Add-to-cart help", body: "Liyvio adds the chosen item to the cart. It never checks out or touches payment.", media: <CartVignette /> },
      { title: "Order-help pages", body: "Delivery, returns and tracking, answered from your policies.", media: <OrderHelpVignette /> },
    ],
    conversation: conversation("store"),
    kpis: [
      { title: "Add-to-cart rate", body: "Share of sessions that end with an item in the cart." },
      { title: "Cart abandonment", body: "Carts left behind after a session, compared with carts without one." },
      { title: "Average order value", body: "Order size when shoppers compared products with Liyvio." },
      { title: "Support tickets", body: "Pre-sale questions that no longer reach your inbox." },
    ],
    setup: [
      { title: "Paste your store URL", body: "Liyvio reads your public catalogue, categories and help pages." },
      { title: "Add policies and talking points", body: "Upload delivery and returns policies and note the products to mention." },
      { title: "Publish", body: "Add one line to your store theme, or share a link in campaigns." },
    ],
    faq: [
      { id: "payment", q: "Can Liyvio take payments?", a: "No. It can add items to the cart, but checkout and payment always stay with the shopper." },
      { id: "platform", q: "Does it work with our store platform?", a: "Liyvio uses your storefront the way a shopper does, so it works on any website, whatever it runs on." },
      { id: "promote", q: "Can it mention products we're promoting?", a: "Add talking points in the editor, and Liyvio mentions them when they fit what the shopper asked." },
      { id: "arabic", q: "Does it speak Arabic?", a: "Yes, in beta. English and Urdu are fully supported." },
      { id: "returns", q: "What about delivery and returns questions?", a: "Upload your policies. Liyvio answers from them and opens the right help page." },
    ],
  },
  education: {
    domain: "education",
    chip: "Universities & LMS",
    metaTitle: "Liyvio for universities",
    description: "A guide to your student portal and LMS that walks students through enrolment, fee vouchers and courses, in Urdu or English.",
    title: "Every student gets a guide to your portal.",
    lead: "Liyvio walks students through enrolment, fee vouchers and the LMS step by step, in Urdu or English, at any hour.",
    scene: "university",
    image: images.solutionEducation,
    pains: [
      { title: "Confusing portals and LMS", body: "Students can't find enrolment, vouchers or assignments in menus built for staff." },
      { title: "Helpdesk queues at semester start", body: "The same questions arrive by the hundred in the same two weeks." },
      { title: "English-only interfaces", body: "Many students think in Urdu, but every screen and guide is in English." },
    ],
    jobs: [
      { title: "Enrolment walkthroughs", body: "Liyvio finds the course, opens it and clicks Enroll with the student.", media: <SearchVignette /> },
      { title: "Fee vouchers and deadlines", body: "Where to download the voucher, and when it's due.", media: <VoucherVignette /> },
      { title: "LMS navigation", body: "Assignments, slides and quizzes, found in seconds.", media: <LmsVignette /> },
      { title: "Explanations in Urdu", body: "Students ask in Urdu and get answers in Urdu, on your English portal.", media: <UrduExplainVignette /> },
    ],
    note: "On login-only portals, Liyvio runs on a guest or demo account you provide. It never asks students for passwords.",
    conversation: conversation("university"),
    kpis: [
      { title: "Helpdesk tickets", body: "Routine portal questions that no longer reach your helpdesk." },
      { title: "Enrolment completion", body: "Students who finish enrolment in the same session they started it." },
      { title: "Time to first login", body: "How quickly new students find their way into the LMS." },
    ],
    setup: [
      { title: "Paste your portal URL", body: "Liyvio reads the public parts of your portal and student guides." },
      { title: "Add guides and a demo account", body: "Upload prospectus and fee policy, and give Liyvio a guest login to show." },
      { title: "Publish", body: "Add the Talk live button to your portal, or share the link with students." },
    ],
    faq: [
      { id: "data", q: "Is student data safe?", a: "Sessions are encrypted, recordings need consent, and you control retention and deletion. Liyvio never asks students for passwords." },
      { id: "login", q: "Our portal needs a login. Can Liyvio use it?", a: "Yes, on a guest or demo account you provide, so it can show students where everything is." },
      { id: "urdu", q: "Does it speak Urdu?", a: "Yes. Students speak Urdu or English, and Liyvio replies in the language it hears." },
      { id: "rush", q: "What happens at semester start?", a: "Each student gets their own session, so nobody waits in a helpdesk queue." },
      { id: "pricing", q: "Is there institutional pricing?", a: "Yes. Institutions get volume minutes, invoicing in PKR and an education discount of [[50% off]]. See Pricing." },
    ],
  },
};
