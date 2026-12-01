"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Player {
  name: string;
  position: string;
  realTeam: string;
  isCaptain: boolean;
  isViceCaptain: boolean;
  isStarting: boolean;
  points: number;
}

interface SquadData {
  userName: string;
  username: string;
  university: string;
  teamName: string;
  formation: string;
  totalPoints: number;
  players: Player[];
}

export default function SharedSquadPage() {
  const params = useParams();
  const userId = params.userId as string;
  const [data, setData] = useState<SquadData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/squad/share/${userId}`)
      .then((res) => res.json())
      .then((d) => {
        if (d.success) setData(d.data);
        else setError(d.error || "Squad not found");
      })
      .catch(() => setError("Failed to load squad"))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-[#111]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C6FF33] border-t-transparent" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-4 text-[#111]">
        <div className="text-center">
          <p className="mb-4 text-[#111]/60">{error || "Squad not found"}</p>
          <Link href="/" className="text-sm font-semibold text-plum hover:underline">Go to Grassroots Fantasy</Link>
        </div>
      </div>
    );
  }

  const starters = data.players.filter((p) => p.isStarting);
  const subs = data.players.filter((p) => !p.isStarting);

  function groupByPosition(players: Player[]) {
    const groups: Record<string, Player[]> = {};
    for (const p of players) {
      const pos = p.position === "SUB" ? "SUB" : p.position;
      if (!groups[pos]) groups[pos] = [];
      groups[pos].push(p);
    }
    return groups;
  }

  const starterGroups = groupByPosition(starters);

  return (
    <div className="min-h-screen bg-white text-[#111]">
      {/* Header */}
      <div className="border-b border-black/5 bg-white">
        <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="GFL" className="h-6 w-6 object-contain" />
            <span className="font-display text-sm font-bold text-[#111]">Grassroots Fantasy</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-lg px-4 py-6">
        {/* User Info */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-plum text-xl font-bold text-white">
            {data.userName.charAt(0)}
          </div>
          <h1 className="font-display text-xl font-bold text-[#111]">{data.teamName}</h1>
          <p className="text-sm text-gray-400">
            {data.userName} {data.username && <span className="text-gray-600">@{data.username}</span>}
          </p>
          <div className="mt-2 flex items-center justify-center gap-3 text-xs text-gray-500">
            <span>{data.university}</span>
            <span className="h-1 w-1 rounded-full bg-gray-700" />
            <span>{data.formation}</span>
            <span className="h-1 w-1 rounded-full bg-gray-700" />
            <span className="font-semibold text-plum">{data.totalPoints} pts</span>
          </div>
        </div>

        {/* Pitch */}
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-b from-[#1f8a42] to-[#0f5c2c] p-4">
          {/* Pitch lines */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white" />
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white" />
            <div className="absolute top-[15%] left-[20%] right-[20%] h-px bg-white" />
            <div className="absolute top-[85%] left-[20%] right-[20%] h-px bg-white" />
            <div className="absolute top-[30%] left-[30%] right-[30%] h-[40%] rounded border border-white" />
          </div>

          {/* Starting 11 */}
          {Object.entries(starterGroups).map(([pos, players]) => (
            <div key={pos} className="relative z-10 flex justify-center gap-3 mb-4">
              {players.map((p) => (
                <div key={p.name} className="flex flex-col items-center w-[68px]">
                  {p.isCaptain && (
                    <div className="mb-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-[8px] font-bold text-black">
                      C
                    </div>
                  )}
                  {p.isViceCaptain && (
                    <div className="mb-1 flex h-5 w-5 items-center justify-center rounded-full bg-sky-400 text-[8px] font-bold text-black">
                      V
                    </div>
                  )}
                  <div className="relative h-10 w-10 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
                    <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white z-0">{p.name.charAt(0)}</span>
                    <img
                      src={`/${p.realTeam}.jpg`}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover z-10"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                  <p className="mt-1 text-[10px] font-medium text-white text-center leading-tight truncate w-full">
                    {p.name.split(" ").pop()}
                  </p>
                  <p className="text-[8px] text-gray-500">{p.realTeam}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Substitutes */}
        <div className="mt-4">
          <p className="mb-2 text-[10px] uppercase text-gray-500 font-medium">Substitutes</p>
          <div className="grid grid-cols-5 gap-2">
            {subs.map((p) => (
              <div key={p.name} className="flex flex-col items-center rounded-2xl bg-[#111] p-2 text-white">
                <div className="relative h-8 w-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white z-0">{p.name.charAt(0)}</span>
                  <img
                    src={`/${p.realTeam}.jpg`}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover z-10"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
                <p className="mt-1 text-[9px] font-medium text-white text-center leading-tight truncate w-full">
                  {p.name.split(" ").pop()}
                </p>
                <p className="text-[8px] text-gray-500">{p.realTeam}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/oauth/consent"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C6FF33] px-6 py-3 text-sm font-bold text-black hover:bg-[#b3e62d] transition-colors"
          >
            Join Grassroots Fantasy
          </Link>
          <p className="mt-3 text-xs text-gray-600">Build your own squad and compete</p>
        </div>
      </div>
    </div>
  );
}
