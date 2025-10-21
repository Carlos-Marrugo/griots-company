import { NextResponse } from "next/server"
import { getChannelVideos } from "@/lib/youtube-api"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const channelId = searchParams.get("channelId")
  const maxResults = Number.parseInt(searchParams.get("maxResults") || "10")

  if (!channelId) {
    return NextResponse.json({ error: "Channel ID is required" }, { status: 400 })
  }

  try {
    const videos = await getChannelVideos(channelId, maxResults)
    return NextResponse.json(videos)
  } catch (error) {
    console.error("Error fetching videos:", error)
    return NextResponse.json({ error: "Failed to fetch videos" }, { status: 500 })
  }
}
