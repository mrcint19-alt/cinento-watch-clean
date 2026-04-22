'use client';

import { useState } from "react";
import CloudflareStreamUploader from "./cloudflare";

type UploadData = {
  mode: "cloudflare" | "fallback";
  streamUid?: string;
  streamStatus?: string;
  fallbackVideoUrl?: string;
};

type Props = {
  initialVideoUrl?: string;
  initialStreamUid?: string;
  initialStreamStatus?: string;
};

export default function FilmVideoSection({
  initialVideoUrl = "",
  initialStreamUid = "",
  initialStreamStatus = "",
}: Props) {
  const [videoUrl, setVideoUrl] = useState(initialVideoUrl);
  const [streamUid, setStreamUid] = useState(initialStreamUid);
  const [streamStatus, setStreamStatus] = useState(initialStreamStatus);

  return (
    <div className="space-y-4">
      <input type="hidden" name="videoUrl" value={videoUrl} readOnly />
      <input type="hidden" name="streamUid" value={streamUid} readOnly />
      <input type="hidden" name="streamStatus" value={streamStatus} readOnly />

      <CloudflareStreamUploader
        initialFallbackUrl={videoUrl}
        onUploaded={(data: UploadData) => {
          if (data.mode === "cloudflare") {
            setVideoUrl("");
            setStreamUid(data.streamUid || "");
            setStreamStatus(data.streamStatus || "processing");
          }

          if (data.mode === "fallback") {
            setVideoUrl(data.fallbackVideoUrl || "");
            setStreamUid("");
            setStreamStatus("fallback");
          }
        }}
      />
    </div>
  );
}