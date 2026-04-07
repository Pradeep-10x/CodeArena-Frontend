import React from "react";

interface ContestInsightsData {
  rank: number;
  score: number;
  totalQuestions: number;
  solved: number;
  unsolved: number;
  attempted: number;
  submissions: number;
}

interface ContestInsightsProps {
  insights: ContestInsightsData;
  isLoading?: boolean;
}

// Skeleton loading for insights
const InsightSkeleton = () => (
  <div className="flex justify-between animate-pulse py-2">
    <div className="h-4 bg-neon/10 rounded w-24"></div>
    <div className="h-4 bg-neon/5 rounded w-8"></div>
  </div>
);

const ContestInsights: React.FC<ContestInsightsProps> = ({
  insights,
  isLoading = false,
}) => {
  return (
    <div className="glass-card rounded-xl p-4 md:p-6 lg:p-8 h-fit mb-10 lg:mb-0 border border-border-void/60 ">
      <h2 className="text-xl font-semibold text-text-primary mb-4">Insights</h2>

      {isLoading ? (
        <div className="space-y-4">
          <InsightSkeleton />
          <InsightSkeleton />
          <InsightSkeleton />
          <InsightSkeleton />
          <InsightSkeleton />
          <InsightSkeleton />
          <InsightSkeleton />
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex justify-between items-center py-1.5">
            <span className="text-text-muted">Your Rank:</span>
            <span className="font-medium text-neon">{insights.rank}</span>
          </div>
          <div className="flex justify-between items-center py-1.5">
            <span className="text-text-muted">Score:</span>
            <span className="font-medium text-emerald-400">{insights.score}</span>
          </div>
          <div className="flex justify-between items-center py-1.5">
            <span className="text-text-muted">Total Questions:</span>
            <span className="font-medium text-blue-400">{insights.totalQuestions}</span>
          </div>
          <div className="flex justify-between items-center py-1.5">
            <span className="text-text-muted">Solved:</span>
            <span className="font-medium text-green-400">
              {insights.solved}
            </span>
          </div>
          <div className="flex justify-between items-center py-1.5">
            <span className="text-text-muted">Unsolved:</span>
            <span className="font-medium text-red-400">
              {insights.unsolved}
            </span>
          </div>
          <div className="flex justify-between items-center py-1.5">
            <span className="text-text-muted">Attempted:</span>
            <span className="font-medium text-blue-400">
              {insights.attempted}
            </span>
          </div>
          <div className="flex justify-between items-center py-1.5">
            <span className="text-text-muted">No. of Submissions:</span>
            <span className="font-medium text-purple-400">{insights.submissions}</span>
          </div>

          {/* Progress bar showing solved/total questions */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-muted">Progress</span>
              <span className="text-neon font-semibold">
                {Math.round((insights.solved / insights.totalQuestions) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full h-2.5 border border-border-void">
              <div
                className="h-2.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg shadow-green-500/25"
                style={{
                  width: `${(insights.solved / insights.totalQuestions) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContestInsights;
