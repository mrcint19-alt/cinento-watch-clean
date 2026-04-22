/*
File: app/api/stream/create-upload/route.ts
Version: v1.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 6.1 - CLOUDFLARE STREAM DIRECT UPLOAD ROUTE
*/

import { NextRequest, NextResponse } from "next/server";

const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const CLOUDFLARE_STREAM_API_TOKEN = process.env.CLOUDFLARE_STREAM_API_TOKEN;

export async function POST(req: NextRequest) {
  try {
    if (!CLOUDFLARE_ACCOUNT_ID || !CLOUDFLARE_STREAM_API_TOKEN) {
      return NextResponse.json(
        {
          success: false,
          provider: "fallback",
          error: "Cloudflare env vars are missing.",
        },
        { status: 200 }
      );
    }

    const body = await req.json();
    const {
      maxDurationSeconds = 7200,
      requireSignedURLs = false,
      meta = {},
    } = body || {};

    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/stream/direct_upload`;

    const cfRes = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${CLOUDFLARE_STREAM_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        maxDurationSeconds,
        requireSignedURLs,
        meta,
      }),
      cache: "no-store",
    });

    const cfJson = await cfRes.json();

    if (!cfRes.ok || !cfJson?.success) {
      return NextResponse.json(
        {
          success: false,
          provider: "fallback",
          error:
            cfJson?.errors?.[0]?.message ||
            `Cloudflare authorization/upload init failed (${cfRes.status})`,
          details: cfJson?.errors || [],
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      success: true,
      provider: "cloudflare",
      uploadURL: cfJson.result?.uploadURL,
      uid: cfJson.result?.uid,
    });
  } catch (error) {
    console.error("create-upload error:", error);

    return NextResponse.json(
      {
        success: false,
        provider: "fallback",
        error: "Unexpected server error while creating Cloudflare upload URL.",
      },
      { status: 200 }
    );
  }
}