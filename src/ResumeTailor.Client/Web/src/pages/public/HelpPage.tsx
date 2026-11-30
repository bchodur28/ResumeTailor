import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRepeat,
  ArrowRight,
  Book,
  CardChecklist,
  CheckCircleFill,
  ChevronDown,
  FileEarmarkText,
  FilePdf,
  Grid3x3Gap,
  Lightbulb,
  ListUl,
  PatchCheck,
  Pen,
  PencilSquare,
  Stars,
} from "react-bootstrap-icons";
import Card from "../../components/ui/Card";
import CollapsibleSection from "../../components/ui/CollapsibleSection";
import InputView from "../../components/forms/InputView";
import ControllerView from "../../components/forms/ControllerView";
import CheckboxView from "../../components/forms/CheckboxView";
import DemoEditExperience from "../../features/landing/components/DemoEditExperience";

type TourStep = "library" | "generate" | "editor" | "tracker";
type DemoStatus =
  | "Interested"
  | "Applied"
  | "Interviewing"
  | "Offer Received"
  | "Rejected";

const tourSteps = [
  { id: "library", number: "01", title: "Build your Library", icon: Book },
  { id: "generate", number: "02", title: "Generate", icon: Stars },
  { id: "editor", number: "03", title: "Edit your resume", icon: PencilSquare },
  {
    id: "tracker",
    number: "04",
    title: "Track applications",
    icon: CardChecklist,
  },
] as const;

const tourCopy: Record<
  TourStep,
  {
    eyebrow: string;
    title: string;
    description: string;
    instructions: string[];
    tip: string;
  }
> = {
  library: {
    eyebrow: "STEP 01 · YOUR FOUNDATION",
    title: "Build an experience library you can reuse",
    description:
      "Save your experience, education, projects, and accomplishments once. Resumade uses this information to tailor future resumes.",
    instructions: [
      "Start with your experience details: role, organization, dates, and location.",
      "Add several specific accomplishment bullets, including results when you have them.",
      "Choose whether AI can select bullets and how many it may include.",
    ],
    tip: "Your library should be more comprehensive than any one resume. You can select different bullets for different jobs.",
  },
  generate: {
    eyebrow: "STEP 02 · TAILOR TO A ROLE",
    title: "Generate from a job description",
    description:
      "Paste the posting for the role you want. Resumade uses the description and your library to produce a starting resume.",
    instructions: [
      "Copy the job description from the posting and paste it into Generate.",
      "Choose how to handle your resume summary, if the option is available.",
      "Review the generated result rather than treating AI suggestions as final.",
    ],
    tip: "Include the actual responsibilities and qualifications. A job title alone gives the AI less context.",
  },
  editor: {
    eyebrow: "STEP 03 · MAKE IT YOURS",
    title: "Review, refine, and export your resume",
    description:
      "Your generated resume is a starting point. Change which library bullets appear, switch between original and AI alternatives, and adjust formatting.",
    instructions: [
      "Select a bullet in the resume preview to reveal its editing controls.",
      "Replace, reorder, or remove bullets; try an AI alternative when available.",
      "Save your changes, then export your finished resume as a PDF.",
    ],
    tip: "AI alternatives are suggestions, not verified accomplishments. Keep only wording that accurately describes your work.",
  },
  tracker: {
    eyebrow: "STEP 04 · STAY ORGANIZED",
    title: "Keep every application in one place",
    description:
      "Your Tracker brings together the resumes you've created, their associated roles, AI scores, and application progress.",
    instructions: [
      "Use sorting, filtering, and view options to find a resume quickly.",
      "Update an application's status as you apply or move through interviews.",
      "Return to the relevant resume whenever you need to review its content.",
    ],
    tip: "Update a status when it changes so the tracker reflects where each opportunity stands.",
  },
};

function DemoFrame({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-300" />
          </div>
          <span className="text-xs font-medium text-slate-600">
            Resumade / {title}
          </span>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold primary-color-dark">
          Interactive example · Sample data
        </span>
      </div>
      <div className="min-w-0 bg-slate-50/60 p-3 sm:p-5">{children}</div>
    </div>
  );
}

function LibraryPreview() {
  const [showBullets, setShowBullets] = useState(true);
  return (
    <DemoFrame title="Experience Library">
      <div className="mx-auto max-w-xl">
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
          <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 primary-color-dark">
            Header
          </span>
          <span className="rounded-lg border border-blue-100 bg-white px-3 py-2 primary-color-dark">
            Education
          </span>
          <span className="rounded-lg primary-bg-300 px-3 py-2 text-white">
            Experience
          </span>
        </div>
        <h4 className="mb-1 text-center text-xl font-bold text-slate-900">
          Edit Experience Library
        </h4>
        <p className="mb-4 text-center text-xs leading-relaxed text-slate-500">
          Capture the experience AI can choose from when tailoring your resume.
        </p>
        <DemoEditExperience />
        {/* <div className="space-y-3 rounded-2xl bg-white p-4 shadow-md sm:p-5">
          <div className="rounded-xl border border-blue-200 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h5 className="text-base font-semibold text-blue-900">
                Experience Details
              </h5>
              <Pen
                className="primary-color-dark primary-color-dark"
                size={18}
              />
            </div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-xs sm:text-sm">
              <dt className="text-slate-600">Type:</dt>
              <dd className="font-medium text-slate-900">Employment</dd>
              <dt className="text-slate-600">Title:</dt>
              <dd className="font-medium text-slate-900">Software Engineer</dd>
              <dt className="text-slate-600">Organization:</dt>
              <dd className="font-medium text-slate-900">Acme Technologies</dd>
              <dt className="text-slate-600">Dates:</dt>
              <dd className="font-medium text-slate-900">Jan 2021 – Present</dd>
              <dt className="text-slate-600">AI bullet selection:</dt>
              <dd className="font-medium text-slate-900">Enabled</dd>
              <dt className="text-slate-600">Max bullets:</dt>
              <dd className="font-medium text-slate-900">5</dd>
            </dl>
          </div>
          <div className="rounded-xl border border-blue-100 bg-slate-50 px-4 py-3 text-center">
            <p className="text-sm font-semibold primary-color-dark">
              Add Summaries
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Optional for many employment experiences
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-blue-200">
            <button
              type="button"
              aria-expanded={showBullets}
              onClick={() => setShowBullets((current) => !current)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-semibold text-blue-900 hover:bg-blue-50"
            >
              <span>
                Bullets{" "}
                <span className="text-xs font-normal text-slate-500">
                  (3 examples)
                </span>
              </span>
              <ChevronDown
                size={16}
                className={`shrink-0 transition-transform ${showBullets ? "rotate-180" : ""}`}
              />
            </button>
            {showBullets && (
              <ul className="space-y-2 border-t border-blue-100 px-5 py-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <li className="list-disc">
                  Built and maintained .NET services for enterprise
                  applications.
                </li>
                <li className="list-disc">
                  Integrated external platforms through REST APIs.
                </li>
                <li className="list-disc">
                  Improved query performance to reduce response times.
                </li>
              </ul>
            )}
          </div>
        </div> */}
      </div>
    </DemoFrame>
  );
}

function GeneratePreview({ onContinue }: { onContinue: () => void }) {
  const [summaryChoice, setSummaryChoice] = useState("tailor");
  return (
    <DemoFrame title="Generate">
      <div className="mx-auto max-w-lg space-y-4 rounded-2xl bg-white p-5 shadow-sm sm:p-7">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-blue-50 p-3 primary-color-dark">
            <Stars size={24} />
          </span>
          <div>
            <h4 className="text-lg font-bold text-slate-900">
              Generate a Resume
            </h4>
            <p className="text-xs text-slate-500">A sample job description</p>
          </div>
        </div>
        <div>
          <label
            className="mb-2 block text-sm font-semibold text-slate-800"
            htmlFor="help-job-description"
          >
            Job description
          </label>
          <textarea
            id="help-job-description"
            readOnly
            rows={5}
            value={
              "Software Engineer — Build reliable C#/.NET APIs, collaborate with frontend engineers using React, and improve SQL performance. Experience with cloud deployment is a plus."
            }
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600 outline-none sm:text-sm"
          />
        </div>
        <div>
          <label
            className="mb-2 block text-sm font-semibold text-slate-800"
            htmlFor="help-summary-mode"
          >
            Summary preference
          </label>
          <select
            id="help-summary-mode"
            value={summaryChoice}
            onChange={(event) => setSummaryChoice(event.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700"
          >
            <option value="tailor">Tailor my existing summary</option>
            <option value="default">Use my default summary</option>
            <option value="none">No summary</option>
          </select>
        </div>
        <button
          type="button"
          onClick={onContinue}
          className="flex w-full items-center justify-center gap-2 rounded-xl primary-bg-300 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
        >
          See example generated resume <ArrowRight size={16} />
        </button>
        <p className="text-center text-xs text-slate-500">
          This demo does not call AI or use credits.
        </p>
      </div>
    </DemoFrame>
  );
}

function EditorPreview() {
  const [useAlternative, setUseAlternative] = useState(false);
  return (
    <DemoFrame title="Resume Editor">
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-blue-200 bg-white p-2 text-[11px] font-medium text-slate-600 shadow-sm">
            <span className="rounded-full bg-blue-50 px-3 py-1.5">
              Title 16pt
            </span>
            <span className="rounded-full bg-blue-50 px-3 py-1.5">
              Sections 14pt
            </span>
            <span className="rounded-full bg-blue-50 px-3 py-1.5">
              Main 11pt
            </span>
          </div>
          <div className="min-h-72 bg-white px-5 py-6 shadow-md sm:px-7">
            <div className="text-center">
              <h4 className="text-lg font-bold text-slate-900">Alex Morgan</h4>
              <p className="text-xs text-slate-600">
                Software Engineer · Minneapolis, MN
              </p>
              <p className="text-[10px] text-slate-500">alex@example.com</p>
            </div>
            <div className="mt-5">
              <h5 className="border-b border-slate-400 pb-1 text-xs font-bold text-slate-900">
                SKILLS
              </h5>
              <p className="mt-2 text-xs text-slate-600">
                C#, .NET, React, TypeScript, SQL Server, Azure
              </p>
            </div>
            <div className="mt-5">
              <h5 className="border-b border-slate-400 pb-1 text-xs font-bold text-slate-900">
                PROFESSIONAL EXPERIENCE
              </h5>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-1 text-xs">
                <span className="font-bold">
                  Software Engineer · Acme Technologies
                </span>
                <span className="text-slate-500">2021 – Present</span>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-slate-700">
                <li>Integrated external platforms through REST APIs.</li>
                <li className="rounded-lg bg-blue-50 px-2 py-2 ring-1 ring-blue-200">
                  {useAlternative
                    ? "Optimized .NET APIs and SQL queries to improve application responsiveness."
                    : "Improved query performance across backend services."}
                </li>
                <li>Developed and maintained reusable frontend components.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="min-w-0 space-y-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold">
              <span>AI Match Score</span>
              <span className="text-green-700">85 / 100</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-blue-500 to-green-500" />
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              Illustrative AI analysis, not a guarantee of job fit.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h5 className="mb-2 text-sm font-semibold text-blue-800">
              AI alternative bullet
            </h5>
            <p className="text-xs leading-relaxed text-slate-600">
              Optimized .NET APIs and SQL queries to improve application
              responsiveness.
            </p>
            <button
              type="button"
              aria-pressed={useAlternative}
              onClick={() => setUseAlternative((current) => !current)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100"
            >
              <ArrowRepeat size={14} />
              {useAlternative ? "Use Original" : "Use Alternative"}
            </button>
          </div>
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-relaxed text-blue-900">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              <FilePdf size={15} /> Save & export
            </div>
            In the real editor, click <strong>Save Resume</strong> before
            downloading your PDF.
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}

const sampleApplications = [
  {
    id: "a",
    company: "Northstar Labs",
    title: "Software Engineer",
    location: "Minneapolis, MN",
    style: "Hybrid",
    score: 88,
    initialStatus: "Interested" as DemoStatus,
  },
  {
    id: "b",
    company: "Brightline",
    title: "Full-Stack Developer",
    location: "Remote",
    style: "Remote",
    score: 82,
    initialStatus: "Applied" as DemoStatus,
  },
  {
    id: "c",
    company: "Riverbend Tech",
    title: "Backend Developer",
    location: "Saint Paul, MN",
    style: "Onsite",
    score: 76,
    initialStatus: "Interviewing" as DemoStatus,
  },
  {
    id: "d",
    company: "Lakeview Systems",
    title: "Software Engineer II",
    location: "Remote",
    style: "Remote",
    score: 79,
    initialStatus: "Rejected" as DemoStatus,
  },
];

const statusStyles: Record<
  DemoStatus,
  { border: string; text: string; bar: string }
> = {
  Interested: {
    border: "border-violet-400",
    text: "text-violet-700",
    bar: "bg-violet-400",
  },
  Applied: {
    border: "border-sky-400",
    text: "text-sky-700",
    bar: "bg-sky-500",
  },
  Interviewing: {
    border: "border-amber-400",
    text: "text-amber-700",
    bar: "bg-amber-500",
  },
  "Offer Received": {
    border: "border-green-400",
    text: "text-green-700",
    bar: "bg-green-500",
  },
  Rejected: {
    border: "border-red-400",
    text: "text-red-700",
    bar: "bg-red-500",
  },
};

function TrackerPreview() {
  const [listView, setListView] = useState(false);
  const [statuses, setStatuses] = useState<Record<string, DemoStatus>>(
    Object.fromEntries(
      sampleApplications.map((app) => [app.id, app.initialStatus]),
    ),
  );

  function advanceStatus(id: string) {
    setStatuses((current) => {
      const next: Partial<Record<DemoStatus, DemoStatus>> = {
        Interested: "Applied",
        Applied: "Interviewing",
        Interviewing: "Offer Received",
      };
      return { ...current, [id]: next[current[id]] ?? current[id] };
    });
  }

  return (
    <DemoFrame title="Tracker">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-lg font-bold text-slate-900">Resumes</h4>
          <div className="flex items-center gap-1 rounded-full border border-blue-200 bg-white px-2 py-1.5 text-xs text-slate-600 shadow-sm">
            <span className="px-2">Sort: Applied On (Newest)</span>
            <button
              type="button"
              aria-label="Show demo grid view"
              aria-pressed={!listView}
              onClick={() => setListView(false)}
              className={`rounded-md p-2 ${!listView ? "primary-bg-300 text-white" : "hover:bg-slate-100"}`}
            >
              <Grid3x3Gap size={16} />
            </button>
            <button
              type="button"
              aria-label="Show demo list view"
              aria-pressed={listView}
              onClick={() => setListView(true)}
              className={`rounded-md p-2 ${listView ? "primary-bg-300 text-white" : "hover:bg-slate-100"}`}
            >
              <ListUl size={16} />
            </button>
          </div>
        </div>
        <div className={listView ? "space-y-3" : "grid gap-3 sm:grid-cols-2"}>
          {sampleApplications.map((app) => {
            const status = statuses[app.id];
            const colors = statusStyles[status];
            const isFinal =
              status === "Offer Received" || status === "Rejected";
            return (
              <article
                key={app.id}
                className={`flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white ${colors.border}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 px-4 py-3">
                  <h5 className="min-w-0 text-xs font-semibold text-slate-900 sm:text-sm">
                    {app.company} – {app.title}
                  </h5>
                  <span className="shrink-0 text-xs font-semibold text-green-700">
                    AI Score: {app.score}
                  </span>
                </div>
                <div className="flex-1 space-y-2 px-4 py-3">
                  <div className={`h-1.5 w-24 rounded-full ${colors.bar}`} />
                  <p className={`text-xs font-semibold ${colors.text}`}>
                    {status}
                  </p>
                  <dl className="space-y-1 text-xs text-slate-600">
                    <div>
                      <dt className="inline">Company: </dt>
                      <dd className="inline font-medium text-slate-800">
                        {app.company}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline">Job Title: </dt>
                      <dd className="inline font-medium text-slate-800">
                        {app.title}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline">Location: </dt>
                      <dd className="inline text-slate-800">{app.location}</dd>
                    </div>
                    <div>
                      <dt className="inline">Work Style: </dt>
                      <dd className="inline text-slate-800">{app.style}</dd>
                    </div>
                  </dl>
                </div>
                <div className="flex justify-center border-t border-slate-200 bg-slate-50 px-3 py-3">
                  {isFinal ? (
                    <span className="py-1 text-xs font-medium text-slate-500">
                      Demo status complete
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => advanceStatus(app.id)}
                      className="rounded-lg border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-blue-800 shadow-sm hover:bg-blue-50"
                    >
                      Advance Status
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="text-center text-[11px] text-slate-500">
          Try switching grid/list views or advancing a sample application
          status. Your real tracker is unchanged.
        </p>
      </div>
    </DemoFrame>
  );
}

const faqs = [
  {
    question: "Do I have to rebuild my experience for every application?",
    answer:
      "No. Your Library is reusable. Build it once, keep it updated, and generate different resumes using the same source experiences and bullets.",
  },
  {
    question: "Can I change AI-selected bullets?",
    answer:
      "Yes. In the resume editor, select a bullet to replace, remove, or reorder it. If an AI alternative exists, you can switch between that suggestion and the original wording.",
  },
  {
    question: "When do my resume edits get saved?",
    answer:
      "Use Save Resume to persist your edits. Discard Changes can undo unsaved edits, and Revert Last Save can restore the previous saved version.",
  },
  {
    question: "What does the AI score mean?",
    answer:
      "It is an AI-generated assessment to help review how a resume aligns with a posting. It isn't a hiring prediction or guarantee of interview success.",
  },
  {
    question: "Can I track a role I haven't applied to yet?",
    answer:
      "Yes. Keep it in Interested, then update the application status as your search progresses.",
  },
];

export default function HelpPage() {
  const [activeStep, setActiveStep] = useState<TourStep>("library");
  const activeCopy = tourCopy[activeStep];

  return (
    <div className="overflow-hidden bg-white text-slate-900">
      {/* Hero matches the public landing page's visual language. */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="pointer-events-none absolute -right-40 -top-48 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-48 h-[400px] w-[400px] rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-20 text-center sm:pt-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium primary-color">
            <Book size={16} /> Resumade Help Center
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Everything you need to{" "}
            <span className="primary-color">get started.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Learn how to build your experience library, tailor your resume,
            refine the result, and stay on top of your applications.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="#walkthrough"
              className="inline-flex items-center gap-2 rounded-xl primary-bg-300 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:primary-bg-400"
            >
              Take the product tour <ArrowRight size={17} />
            </a>
            <Link
              to="/app"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Open Resumade
            </Link>
          </div>
        </div>
      </section>

      {/* Quick workflow overview. */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-9 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest primary-color">
            The workflow
          </p>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            From your career history to your next application
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tourSteps.map(({ id, number, title, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveStep(id);
                document
                  .getElementById("walkthrough")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-xl bg-blue-50 p-3 primary-color">
                  <Icon size={22} />
                </span>
                <span className="text-2xl font-bold text-blue-100">
                  {number}
                </span>
              </div>
              <h3 className="font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {tourCopy[id].description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Simplified demos: no real account state is accessed or mutated. */}
      <section
        id="walkthrough"
        className="scroll-mt-5 border-y border-slate-100 bg-slate-50 py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest primary-color">
              Explore the app
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              See how each part works
            </h2>
            <p className="mt-3 text-slate-600">
              Try the simplified examples below. They use sample data and won't
              change your account.
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Help topics"
            className="mb-7 flex flex-wrap justify-center gap-2"
          >
            {tourSteps.map(({ id, title, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`help-tab-${id}`}
                aria-controls="help-tour-panel"
                aria-selected={activeStep === id}
                onClick={() => setActiveStep(id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${activeStep === id ? "primary-bg-300 text-white shadow-sm" : "border border-blue-100 bg-white primary-color-dark hover:bg-blue-50"}`}
              >
                <Icon size={17} />
                {title}
              </button>
            ))}
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] xl:gap-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="mb-3 text-xs font-bold tracking-widest primary-color">
                {activeCopy.eyebrow}
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                {activeCopy.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {activeCopy.description}
              </p>
              <ol className="mt-7 space-y-5">
                {activeCopy.instructions.map((instruction, index) => (
                  <li key={instruction} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold primary-color-dark">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-sm leading-relaxed text-slate-700">
                      {instruction}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold primary-color">
                  <Lightbulb size={18} /> Tip
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  {activeCopy.tip}
                </p>
              </div>
            </div>
            <div
              role="tabpanel"
              id="help-tour-panel"
              aria-labelledby={`help-tab-${activeStep}`}
              className="min-w-0"
            >
              {activeStep === "library" && <LibraryPreview />}
              {activeStep === "generate" && (
                <GeneratePreview onContinue={() => setActiveStep("editor")} />
              )}
              {activeStep === "editor" && <EditorPreview />}
              {activeStep === "tracker" && <TrackerPreview />}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest primary-color">
            Helpful habits
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            Get better results from your library
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            The quality of your source information matters. A detailed, accurate
            library gives you more flexibility when tailoring each resume.
          </p>
          <div className="mt-7 space-y-4">
            {[
              "Write accomplishments with action, context, and measurable outcomes where possible.",
              "Store more useful bullets than you plan to show on one resume.",
              "Double-check AI-generated alternatives before accepting them.",
              "Save resume edits before exporting the PDF.",
            ].map((tip) => (
              <div
                key={tip}
                className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
              >
                <CheckCircleFill
                  size={18}
                  className="mt-0.5 shrink-0 text-green-600"
                />
                {tip}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:p-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 primary-color">
                <FileEarmarkText size={23} />
              </div>
              <div>
                <h3 className="font-bold">A strong accomplishment bullet</h3>
                <p className="text-xs text-slate-500">
                  Specific, accurate, and easy to scan
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Instead of
              </p>
              <p className="text-sm text-slate-600">
                Worked on API improvements.
              </p>
            </div>
            <div className="my-3 flex justify-center primary-color-dark">
              <ArrowRight className="rotate-90" size={18} />
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider primary-color-dark">
                Try
              </p>
              <p className="text-sm text-slate-800">
                Reduced API response times by optimizing SQL queries and
                removing redundant data fetching.
              </p>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Only include outcomes and metrics that you can support.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest primary-color">
              Common questions
            </p>
            <h2 className="text-3xl font-bold">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    className="shrink-0 primary-color-dark transition-transform group-open:rotate-180"
                    size={17}
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-slate-900 px-6 py-14 text-center text-white sm:px-10">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <PatchCheck size={28} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to put it into practice?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Start with your library, then tailor a resume for your next
            opportunity.
          </p>
          <Link
            to="/app"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-blue-50"
          >
            Open Resumade <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
