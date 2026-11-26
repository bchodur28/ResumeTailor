import { useMemo, useState } from "react";
import { useAdminAiUsage } from "../hooks/useAdminAiUsage";

const formatNumber = (value: number) => value.toLocaleString("en-US");

const formatCost = (value: number, digits = 4) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

const getDate = (daysAgo = 0) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - daysAgo);

  return date.toISOString().slice(0, 10);
};

export const AdminAiUsage = () => {
  const [from, setFrom] = useState(() => getDate(29));
  const [to, setTo] = useState(() => getDate());

  const validRange = Boolean(from && to && from <= to);

  const { data, isLoading, isFetching, error, refetch } = useAdminAiUsage(
    from,
    to,
  );

  const statistics = useMemo(() => {
    const records = data ?? [];

    const totals = records.reduce(
      (result, record) => {
        result.inputTokens += record.inputTokens;
        result.outputTokens += record.outputTokens;
        result.totalTokens += record.totalTokens;
        result.cost += record.cost;

        return result;
      },
      {
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        cost: 0,
      },
    );

    return {
      ...totals,
      requests: records.length,
      averageCost: records.length ? totals.cost / records.length : 0,
    };
  }, [data]);

  const dailyUsage = useMemo(() => {
    if (!validRange) return [];

    const grouped = new Map<string, number>();

    const current = new Date(`${from}T00:00:00Z`);
    const end = new Date(`${to}T00:00:00Z`);

    while (current <= end) {
      grouped.set(current.toISOString().slice(0, 10), 0);
      current.setUTCDate(current.getUTCDate() + 1);
    }

    for (const record of data ?? []) {
      const date = new Date(record.createdDate).toISOString().slice(0, 10);

      if (grouped.has(date)) {
        grouped.set(date, (grouped.get(date) ?? 0) + record.cost);
      }
    }

    return Array.from(grouped.entries()).map(([date, cost]) => ({
      date,
      cost,
    }));
  }, [data, from, to, validRange]);

  const modelUsage = useMemo(() => {
    const grouped = new Map<
      string,
      {
        model: string;
        requests: number;
        tokens: number;
        cost: number;
      }
    >();

    for (const record of data ?? []) {
      const current = grouped.get(record.model) ?? {
        model: record.model,
        requests: 0,
        tokens: 0,
        cost: 0,
      };

      current.requests++;
      current.tokens += record.totalTokens;
      current.cost += record.cost;

      grouped.set(record.model, current);
    }

    return Array.from(grouped.values()).sort((a, b) => b.cost - a.cost);
  }, [data]);

  const records = useMemo(
    () =>
      [...(data ?? [])].sort(
        (a, b) =>
          new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime(),
      ),
    [data],
  );

  const maxDailyCost = Math.max(...dailyUsage.map((day) => day.cost), 0.000001);

  const tokenCount = statistics.inputTokens + statistics.outputTokens;

  const inputPercentage = tokenCount
    ? (statistics.inputTokens / tokenCount) * 100
    : 0;

  const outputPercentage = tokenCount
    ? (statistics.outputTokens / tokenCount) * 100
    : 0;

  const setDateRange = (days: number) => {
    setFrom(getDate(days - 1));
    setTo(getDate());
  };

  return (
    <section className="space-y-6">
      {/* Header and date filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">AI Usage</h2>

          <p className="text-sm text-slate-500">
            Monitor OpenAI requests, token usage and costs.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="flex rounded-lg border border-slate-200 bg-white">
            {[7, 30, 90].map((days) => (
              <button
                key={days}
                onClick={() => setDateRange(days)}
                className="px-3 py-2 text-sm hover:bg-slate-100"
              >
                {days}D
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-500">
              From (UTC)
            </label>

            <input
              type="date"
              value={from}
              max={to}
              onChange={(e) => setFrom(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-500">
              To (UTC)
            </label>

            <input
              type="date"
              value={to}
              min={from}
              onChange={(e) => setTo(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <button
            onClick={() => refetch()}
            disabled={isFetching || !validRange}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isFetching ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {!validRange ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-700">
          Please select a valid date range.
        </div>
      ) : isLoading ? (
        <div className="flex h-64 items-center justify-center text-slate-500">
          Loading analytics...
        </div>
      ) : error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
          {error.message}
        </div>
      ) : (
        <>
          {/* Overview cards */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard
              label="Total AI Requests"
              value={formatNumber(statistics.requests)}
              description="Recorded AI operations"
            />

            <StatCard
              label="Total Cost"
              value={formatCost(statistics.cost)}
              description="Estimated OpenAI cost"
            />

            <StatCard
              label="Total Tokens"
              value={formatNumber(statistics.totalTokens)}
              description="Input and output combined"
            />

            <StatCard
              label="Average Request Cost"
              value={formatCost(statistics.averageCost)}
              description="Cost per recorded request"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-3 gap-4">
            {/* Daily cost */}
            <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-800">Daily AI Cost</h3>

              <p className="text-sm text-slate-500">
                Daily spending over the selected period
              </p>

              <div className="mt-6 overflow-x-auto">
                <div
                  className="flex h-48 items-end gap-1 border-b border-slate-200"
                  style={{
                    minWidth: dailyUsage.length * 8,
                  }}
                >
                  {dailyUsage.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.date}: ${formatCost(day.cost)}`}
                      className="flex-1 rounded-t-sm bg-blue-500 hover:bg-blue-700"
                      style={{
                        height: `${(day.cost / maxDailyCost) * 100}%`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>{from}</span>
                <span>{to}</span>
              </div>
            </div>

            {/* Token breakdown */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-semibold text-slate-800">Token Breakdown</h3>

              <div className="mt-6 space-y-6">
                <TokenBar
                  label="Input Tokens"
                  value={statistics.inputTokens}
                  percentage={inputPercentage}
                  color="bg-blue-500"
                />

                <TokenBar
                  label="Output Tokens"
                  value={statistics.outputTokens}
                  percentage={outputPercentage}
                  color="bg-violet-500"
                />
              </div>
            </div>
          </div>

          {/* Usage by model */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 p-5">
              <h3 className="font-semibold text-slate-800">Usage by Model</h3>

              <p className="text-sm text-slate-500">
                Compare usage and spending across AI models.
              </p>
            </div>

            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Model</th>
                  <th className="px-5 py-3 font-medium">Requests</th>
                  <th className="px-5 py-3 font-medium">Tokens</th>
                  <th className="px-5 py-3 font-medium">Avg. Cost</th>
                  <th className="px-5 py-3 font-medium">Total Cost</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {modelUsage.map((model) => (
                  <tr key={model.model} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium">{model.model}</td>
                    <td className="px-5 py-3">
                      {formatNumber(model.requests)}
                    </td>
                    <td className="px-5 py-3">{formatNumber(model.tokens)}</td>
                    <td className="px-5 py-3">
                      {formatCost(model.cost / model.requests)}
                    </td>
                    <td className="px-5 py-3 font-medium">
                      {formatCost(model.cost)}
                    </td>
                  </tr>
                ))}

                {modelUsage.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-500">
                      No usage recorded.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Individual requests */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h3 className="font-semibold text-slate-800">
                  AI Request History
                </h3>

                <p className="text-sm text-slate-500">
                  Individual recorded AI requests.
                </p>
              </div>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                {formatNumber(records.length)} records
              </span>
            </div>

            <div className="max-h-[500px] overflow-auto">
              <table className="w-full whitespace-nowrap text-left text-sm tabular-nums">
                <thead className="sticky top-0 bg-slate-50 text-slate-500">
                  <tr>
                    {[
                      "Date",
                      "Model",
                      "Input Tokens",
                      "Output Tokens",
                      "Total Tokens",
                      "Cost",
                    ].map((header) => (
                      <th key={header} className="px-5 py-3 font-medium">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {records.map((record, index) => (
                    <tr
                      key={`${record.createdDate}-${index}`}
                      className="hover:bg-slate-50"
                    >
                      <td className="px-5 py-3 text-slate-600">
                        {new Date(record.createdDate).toLocaleString()}
                      </td>

                      <td className="px-5 py-3">{record.model}</td>

                      <td className="px-5 py-3">
                        {formatNumber(record.inputTokens)}
                      </td>

                      <td className="px-5 py-3">
                        {formatNumber(record.outputTokens)}
                      </td>

                      <td className="px-5 py-3">
                        {formatNumber(record.totalTokens)}
                      </td>

                      <td className="px-5 py-3 font-medium">
                        {formatCost(record.cost)}
                      </td>
                    </tr>
                  ))}

                  {records.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-10 text-center text-slate-500"
                      >
                        No AI requests found for this period.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

type StatCardProps = {
  label: string;
  value: string;
  description: string;
};

const StatCard = ({ label, value, description }: StatCardProps) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <p className="text-sm font-medium text-slate-500">{label}</p>

    <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
      {value}
    </p>

    <p className="mt-2 text-xs text-slate-400">{description}</p>
  </div>
);

type TokenBarProps = {
  label: string;
  value: number;
  percentage: number;
  color: string;
};

const TokenBar = ({ label, value, percentage, color }: TokenBarProps) => (
  <div>
    <div className="flex justify-between text-sm">
      <span className="text-slate-600">{label}</span>

      <span className="text-slate-500">{percentage.toFixed(1)}%</span>
    </div>

    <p className="mt-1 text-2xl font-semibold text-slate-900">
      {formatNumber(value)}
    </p>

    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  </div>
);
