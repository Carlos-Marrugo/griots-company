import { NextResponse } from "next/server"
import { getChannelLiveStatus } from "@/lib/youtube-api"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const channelId = searchParams.get("channelId")

  if (!channelId) {
    return NextResponse.json({ error: "Channel ID is required" }, { status: 400 })
  }

  try {
    const liveStatus = await getChannelLiveStatus(channelId)
    return NextResponse.json(liveStatus)
  } catch (error) {
    console.error("Error fetching live status:", error)
    return NextResponse.json({ error: "Failed to fetch live status" }, { status: 500 })
  }
}
