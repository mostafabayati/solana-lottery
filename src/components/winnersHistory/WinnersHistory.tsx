"use client";

interface IWinner {
  className: string;
}

export default function WinnersHistory(props: IWinner) {
  const { className } = props;
  return (
    <section>
      <h2 className="text-2xl font-bold mb-3 text-green-400">
        Top 3 Winners History
      </h2>
      <div className="space-y-6">
        <div className={className}>
          <p className="text-gray-300 text-xs mb-3 border-b border-gray-500 pb-2">
            Apr 15, 2025, 8:32 PM
          </p>
          <div className="space-y-3">
            {/* 1st Place */}
            <div
              className="flex justify-between items-center text-sm pb-3 border-b
              border-gray-500"
            >
              <span className="text-gray-300 font-mono truncate max-w-[70%]">
                E9bKbvGKmSE6m5hJ864XKGLt2h0GrtzUZDxB6Z3hwt19
              </span>
              <span className="font-medium text-green-500">2.45 SOL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
