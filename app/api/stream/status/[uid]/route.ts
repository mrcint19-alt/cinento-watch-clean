/*
File: app/api/stream/status/[uid]/route.ts
Version: v1.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 6.2 - CLOUDFLARE STREAM STATUS ROUTE
*/

import { NextRequest, NextResponse } from "next/server";

const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const CLOUDFLARE_STREAM_API_TOKEN = process.env.CLOUDFLARE_STREAM_API_TOKEN;

type RouteContext = {
  params: Promise<{ uid: string }>;
};

export async function GET(_req: NextRequest, context: RouteContext) {
  try {
    const { uid } = await context.params;

    if (!uid) {
      return NextResponse.json(
        { success: false, error: "Missing video UID." },
        { status: 400 }
      );
    }

    if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_STREAM_API_TOKEN) {
      return NextResponse.json(
        { success: false, error: "Cloudflare env vars are missing." },
        { status: 500 }
      );
    }

    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/stream/${uid}`;

    const cfRes = await fetch(endpoint, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${CLOUDFLARE_STREAM_API_TOKEN}`,
      },
      cache: "no-store",
    });

    const cfJson = await cfRes.json();

    if (!cfRes.ok || !cfJson?.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            cfJson?.errors?.[0]?.message ||
            `Failed to fetch video status (${cfRes.status})`,
          details: cfJson?.errors || [],
        },
        { status: 500 }
      );
    }

    const result = cfJson.result || {};

    return NextResponse.json({
      success: true,
      uid: result.uid,
      readyToStream: result.readyToStream ?? false,
      status: result.status?.state || "unknown",
      thumbnail: result.thumbnail || "",
      preview: result.preview || "",
      duration: result.duration || 0,
    });
  } catch (error) {
    console.error("stream status error:", error);

    return NextResponse.json(
      { success: false, error: "Unexpected server error while checking status." },
      { status: 500 }
    );
  }
}