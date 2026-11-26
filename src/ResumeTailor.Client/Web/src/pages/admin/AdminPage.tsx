import { useState } from "react";
import { AdminAiUsage } from "./components/AdminAiUsage";

type AdminTab = "overview" | "accounts" | "credits" | "activity";

const tabs: { id: AdminTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "accounts", label: "Accounts" },
  { id: "credits", label: "Credits" },
  { id: "activity", label: "Activity" },
];

export const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-[1600px] space-y-6 px-8 py-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Administration
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Application monitoring and management
            </p>
          </div>

          <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
            Administrator
          </span>
        </header>

        <nav className="flex gap-6 border-b border-slate-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-2 pb-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === "overview" && <AdminAiUsage />}

        {activeTab === "accounts" && <ComingSoon title="Account Management" />}

        {activeTab === "credits" && <ComingSoon title="Credit Management" />}

        {activeTab === "activity" && (
          <ComingSoon title="Application Activity" />
        )}
      </div>
    </main>
  );
};

const ComingSoon = ({ title }: { title: string }) => (
  <div className="rounded-xl border border-dashed border-slate-300 bg-white p-16 text-center">
    <h2 className="text-xl font-semibold text-slate-800">{title}</h2>

    <p className="mt-2 text-sm text-slate-500">
      This section has not been implemented yet.
    </p>
  </div>
);
