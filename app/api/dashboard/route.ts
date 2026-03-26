import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import {
  getArtistLoyalty,
  getDiscoveryRate,
  getHeatmapData,
  getLatestPlayHistoryUpdate,
  getListeningMomentum,
  getMiniWrapped,
  getNewTracksThisWeek,
  getRecentlyPlayed,
  getTopArtistsThisWeek,
  getTopTracksThisWeek,
} from "@/lib/dashboard/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const [
    topTracks,
    topArtists,
    recentPlays,
    latestPlayHistoryUpdate,
    listeningMomentum,
    miniWrapped,
    heatmapData,
    discoveryRate,
    artistLoyalty,
    newTracks,
  ] = await Promise.all([
    getTopTracksThisWeek(user.id),
    getTopArtistsThisWeek(user.id),
    getRecentlyPlayed(user.id),
    getLatestPlayHistoryUpdate(user.id),
    getListeningMomentum(user.id),
    getMiniWrapped(user.id),
    getHeatmapData(user.id),
    getDiscoveryRate(user.id),
    getArtistLoyalty(user.id),
    getNewTracksThisWeek(user.id),
  ]);

  return NextResponse.json({
    topTracks,
    topArtists,
    recentPlays,
    latestPlayHistoryUpdate,
    listeningMomentum,
    miniWrapped,
    heatmapData,
    discoveryRate,
    artistLoyalty,
    newTracks,
    serverRefreshedAt: new Date().toISOString(),
  });
}
