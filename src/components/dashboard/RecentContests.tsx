"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Trophy, Users, Clock, Target, ExternalLink, Calendar, Award } from "lucide-react"

interface RecentContestsProps {
  className?: string
}

interface Contest {
  contestId: string
  title: string
  startTime: string
  endTime: string
  status: "UPCOMING" | "ONGOING" | "ENDED"
  participantCount: number
}

const LoadingSkeleton = () => (
  <div className="space-y-3 animate-pulse">
    {/* Header skeleton */}
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-neon/10 rounded-full"></div>
        <div className="h-4 w-28 bg-neon/10 rounded"></div>
      </div>
      <div className="h-3 w-16 bg-neon/5 rounded"></div>
    </div>

    {/* Contest cards skeleton */}
    {Array.from({ length: 3 }).map((_, i) => (
      <div key={i} className="p-4 border border-border-void/60 rounded-lg space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-4 w-32 bg-neon/10 rounded"></div>
          <div className="h-3 w-12 bg-neon/5 rounded"></div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1">
            <div className="h-3 w-8 bg-neon/5 rounded"></div>
            <div className="h-4 w-12 bg-neon/10 rounded"></div>
          </div>
          <div className="space-y-1">
            <div className="h-3 w-12 bg-neon/5 rounded"></div>
            <div className="h-4 w-16 bg-neon/10 rounded"></div>
          </div>
          <div className="space-y-1">
            <div className="h-3 w-16 bg-neon/5 rounded"></div>
            <div className="h-4 w-20 bg-neon/10 rounded"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
)

export default function RecentContests({ className = "" }: RecentContestsProps) {
  const [contests, setContests] = useState<Contest[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const isDev = process.env.NODE_ENV === "development"

  useEffect(() => {
    const fetchContests = async () => {
      const token = localStorage.getItem("accessToken")

      if (!token) {
        console.error("No access token found in local storage")
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/contest/my-contests`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const data = await response.json()
        console.log("Fetched contests data:", data)

       

        if (data.contests && Array.isArray(data.contests)) {
          setContests(data.contests)
        } else {
          console.error("Expected contests array but got:", data)
          setContests([])
        }
      } catch (error) {
        console.error("Error fetching contests:", error)
        setContests([])
        
      } finally {
        setLoading(false)
      }
    }

    fetchContests()
  }, [isDev])

  // Function to calculate duration
  const calculateDuration = (startTime: string, endTime: string) => {
    const start = new Date(startTime)
    const end = new Date(endTime)
    const durationMs = end.getTime() - start.getTime() // Duration in milliseconds

    const days = Math.floor(durationMs / (1000 * 60 * 60 * 24))
    const hours = Math.floor((durationMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60))

    let duration = ""
    if (days > 0) duration += `${days}d `
    if (hours > 0) duration += `${hours}h `
    if (minutes > 0) duration += `${minutes}m`
    if (!duration) duration = "0m"

    return duration.trim()
  }

  const formatScore = (participantCount: number) => {
    if (participantCount >= 1000) return `${(participantCount / 1000).toFixed(1)}K`
    return participantCount.toString()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "UPCOMING":
        return "text-blue-400"
      case "ONGOING":
        return "text-green-400"
      case "ENDED":
        return "text-gray-400"
      default:
        return "text-neon"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleContestClick = (contestId: string, status: string) => {
    if (status === "ONGOING") {
      router.push(`/contest/${contestId}`)
    } else if (status === "UPCOMING") {
      router.push(`/contest/join/${contestId}`)
    } else {
      router.push(`/contest-history/${contestId}`)
    }
  }

  if (loading) {
    return (
      <div className={`glass-card rounded-xl p-4 backdrop-blur-sm ${className}`}>
        <LoadingSkeleton />
      </div>
    )
  }

  return (
    <div
      className={`glass-card rounded-xl p-4 md:p-6 backdrop-blur-sm relative ${className}`}
    >

      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border-void/60">
        <div className="flex items-center gap-2">

          <h2 className="text-lg md:text-xl font-semibold">My Contest</h2>
        </div>
        <Link
          href="/recent-contests"
          className="flex items-center gap-1 text-xs text-neon/70 hover:text-neon transition-colors group"
          prefetch={true}
        >
          <span>View All</span>
          <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Contest Cards */}
      <div className="space-y-3">
        {contests.length > 0 ? (
          contests.slice(0, 3).map((contest) => (
            <div
              key={contest.contestId}
              onClick={() => handleContestClick(contest.contestId, contest.status)}
              className="group relative p-4 rounded-lg border border-border-void bg-surface/50 hover:bg-surface-hover/50 transition-all duration-200 hover:scale-[1.02]  cursor-pointer"
            >
              {/* Contest Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <Trophy className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <h3 className="text-sm font-bold text-white truncate">{contest.title}</h3>
                </div>
                <div className="flex items-center gap-1 text-xs text-text-secondary">
                  <Calendar className="w-3 h-3" />
                  <span className="font-mono">{formatDate(contest.startTime)}</span>
                </div>
              </div>

              {/* Contest Stats */}
              <div className="grid grid-cols-3 gap-4 mb-3">
                {/* Status */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Target className="w-3 h-3 text-text-muted/70" />
                    <span className="text-xs text-text-muted uppercase tracking-wide font-medium">Status</span>
                  </div>
                  <div className={`text-lg font-bold ${getStatusColor(contest.status)}`}>
                    {contest.status}
                  </div>
                </div>

                {/* Players */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-text-muted/70" />
                    <span className="text-xs text-text-muted uppercase tracking-wide font-medium">Players</span>
                  </div>
                  <div className="text-lg font-bold text-neon text-center">{formatScore(contest.participantCount)}</div>
                </div>

                {/* Duration */}
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-text-muted/70" />
                    <span className="text-xs text-text-muted uppercase tracking-wide font-medium">Duration</span>
                  </div>
                  <div className="text-lg font-bold text-purple-400 text-center">
                    {calculateDuration(contest.startTime, contest.endTime)}
                  </div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-neon/5 to-neon/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
            </div>
          ))
        ) : (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-neon/10 to-neon/5 flex items-center justify-center mx-auto border border-border-void">
              <Award className="w-6 h-6 text-neon/50" />
            </div>
            <div>
              <p className="text-text-primary/80 font-medium mb-1">No Contest History</p>
              <p className="text-xs text-text-muted">Join contests to see your participation history here</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-border-void/60 text-center">
        <span className="text-neon/50 text-xs font-mono">
          {contests.length > 0
            ? `Showing ${Math.min(contests.length, 3)} of ${contests.length} contests created by you`
            : "Ready for your first contest?"}
        </span>
      </div>
    </div>
  )
}
