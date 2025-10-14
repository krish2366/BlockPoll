import React, { useEffect } from "react";
import { useBlockPoll } from "../context/BlockPollContext";
import CandidateCard from "../components/CandidateCard";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadialBarChart,
  RadialBar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const Home = () => {
  const { candidates, isLoading } = useBlockPoll();

  // Color palette for charts
  const CHART_COLORS = [
    "#8B5CF6",
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#EC4899",
  ];

  // Calculate total votes for percentage
  const totalVotes = candidates.reduce(
    (sum, candidate) => sum + candidate.voteCount,
    0
  );


  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Hero Section with Gradient Background */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-slate-950 to-blue-500/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-500/20 via-transparent to-transparent"></div>

        <div className="relative z-10 px-8 pt-16 pb-10">
          {/* Page Title */}
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-3 bg-slate-900/50 border border-violet-500/30 rounded-full px-6 py-2 backdrop-blur-sm">
              <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-violet-400">
                Decentralized Voting
              </span>
            </div>

            <h1 className="text-5xl font-bold bg-gradient-to-r from-violet-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Cast Your Vote
            </h1>

            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Secure, transparent, and immutable voting powered by blockchain
              technology
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 pb-16 space-y-12">
        {/* Candidate Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full"></div>
            <h2 className="text-2xl font-bold text-slate-200">Candidates</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidates.length > 0 ? (
              candidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  id={candidate.id}
                  name={candidate.name}
                  voteCount={candidate.voteCount}
                />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-16 space-y-4">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                  <svg
                    className="w-8 h-8 text-slate-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
                <p className="text-slate-400 text-center">
                  No candidates found or loading...
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Live Results Charts */}
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Pie Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 border-b border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-50">
                      Vote Distribution
                    </h2>
                    <p className="text-sm text-slate-400">
                      Percentage breakdown by candidate
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-slate-800 border border-emerald-500/30 px-4 py-2 rounded-lg">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-slate-300">
                    Live
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900">
              {candidates.length > 0 && totalVotes > 0 ? (
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <defs>
                      {CHART_COLORS.map((color, index) => (
                        <linearGradient
                          key={index}
                          id={`pieGradient${index}`}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor={color} stopOpacity={1} />
                          <stop
                            offset="100%"
                            stopColor={color}
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                      ))}
                    </defs>
                    <Pie
                      data={candidates}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(1)}%`
                      }
                      outerRadius={130}
                      fill="#8884d8"
                      dataKey="voteCount"
                    >
                      {candidates.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={`url(#pieGradient${
                            index % CHART_COLORS.length
                          })`}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1E293B",
                        borderRadius: "12px",
                        border: "1px solid #334155",
                        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                      }}
                      labelStyle={{
                        color: "#F8FAFC",
                        fontWeight: "600",
                        marginBottom: "4px",
                      }}
                      itemStyle={{ color: "#A78BFA" }}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="circle"
                      wrapperStyle={{ color: "#94A3B8", fontSize: "14px" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 space-y-4">
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                    <svg
                      className="w-8 h-8 text-slate-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                      />
                    </svg>
                  </div>
                  <p className="text-slate-400 text-center">
                    No votes to display yet.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
