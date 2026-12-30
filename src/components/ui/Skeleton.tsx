"use client";

export function EventCardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] animate-pulse"
        >
          <div className="h-1.5 w-full bg-gray-200" />
          <div className="p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex gap-3 flex-1">
                <div className="w-11 h-11 rounded-xl bg-gray-100 shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-3/5 bg-gray-200 rounded" />
                  <div className="h-3 w-2/5 bg-gray-100 rounded" />
                </div>
              </div>
              <div className="h-5 w-16 bg-gray-100 rounded-full" />
            </div>
            <div className="pt-2.5 border-t border-dashed border-gray-100 flex justify-between items-center">
              <div className="h-3 w-28 bg-gray-100 rounded" />
              <div className="h-3 w-14 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ListRowSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white p-4 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex items-center justify-between gap-3 animate-pulse"
        >
          <div className="flex items-center gap-3.5 flex-1 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-gray-100 shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-1/2 bg-gray-200 rounded" />
              <div className="h-3 w-1/3 bg-gray-100 rounded" />
            </div>
          </div>
          <div className="h-6 w-16 bg-gray-100 rounded-full shrink-0" />
        </div>
      ))}
    </div>
  );
}
