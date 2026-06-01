import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function ReviewLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-6">
      <div className="max-w-[1400px] mx-auto bg-white rounded-xl shadow overflow-hidden">
        {/* Top Breadcrumb */}
        <div className="px-4 md:px-8 py-4 border-b text-sm text-gray-600 flex items-center justify-between">
          <span>
            Inbox / codeguardrails / Add rate limiting to API endpoints #847
          </span>

          {/* Mobile Sidebar Toggle */}
          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside
            className={`bg-gray-50 border-r p-6 w-72 space-y-6
            ${sidebarOpen ? "block" : "hidden"}
            md:block`}
          >
            <div>
              <div className="text-sm font-semibold mb-3">
                CHECKS <span className="text-gray-400 ml-2">0/2</span>
              </div>

              <div className="h-2 bg-gray-200 rounded"></div>
            </div>

            <div>
              <div className="text-xs text-gray-500 mb-3">NEEDS REVIEW</div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 bg-gray-200 px-3 py-2 rounded">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  Anti-Slop
                </div>

                <div className="flex items-center gap-3 px-3 py-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  Accessibility
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-4 md:p-8">
            <h1 className="text-2xl md:text-3xl font-semibold mb-1">
              Anti-Slop
            </h1>

            <p className="text-gray-500 mb-6 text-sm">18 days ago</p>

            <h3 className="font-semibold mb-2 text-sm md:text-base">
              AGENT SUMMARY
            </h3>

            <p className="text-gray-600 mb-6 max-w-2xl text-sm md:text-base">
              Remove filler JSDoc, redundant type annotations, and verbose
              variable names
            </p>

            {/* Tabs */}
            <div className="flex gap-3 mb-6">
              <button className="px-4 py-2 bg-gray-200 rounded-md text-sm">
                Changes
              </button>

              <button className="px-4 py-2 text-gray-500 text-sm">Logs</button>
            </div>

            {/* Code Block */}
            <div className="border rounded-lg overflow-hidden relative">
              {/* File Header */}
              <div className="bg-gray-100 px-4 py-2 flex justify-between text-sm">
                <span className="truncate">src/middleware/rateLimit.ts</span>

                <span className="text-green-600 font-medium">+9</span>
              </div>

              {/* Scrollable Code */}
              <div className="font-mono text-sm max-h-[400px] md:max-h-[500px] overflow-y-auto p-4 space-y-2">
                {/* Added */}
                <div className="bg-green-50 border-l-4 border-green-400 px-4 py-2">
                  const buckets = new Map&lt;string, TokenBucket&gt;();
                </div>

                <div className="bg-green-50 border-l-4 border-green-400 px-4 py-2">
                  function getClientKey(req: Request) {"{"}
                </div>

                {/* Removed */}
                <div className="bg-red-50 border-l-4 border-red-400 px-4 py-2">
                  /** Refills tokens in the bucket */
                </div>

                {/* Example lines */}
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-red-50 border-l-4 border-red-400 px-4 py-2"
                  >
                    Example removed line {i + 1}
                  </div>
                ))}

                {/* Sticky Action Bar */}
                <div className="sticky bottom-4 flex justify-center pt-6">
                  <div className="bg-white shadow-xl rounded-full flex items-center gap-4 px-6 py-3">
                    <button className="text-red-500 font-semibold">
                      ✕ Reject
                    </button>

                    <button className="bg-green-500 text-white px-4 py-2 rounded-full">
                      ✓ Accept
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
