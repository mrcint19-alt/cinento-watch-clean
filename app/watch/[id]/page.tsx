/*
File: components/admin/CloudflareStreamUploader.tsx
Version: v1.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 6.3 - ADMIN STREAM UPLOADER WITH PROFESSIONAL FALLBACK
*/

"use client";

import { useRef, useState } from "react";

type UploadResult = {
  mode: "cloudflare" | "fallback";
  streamUid?: string;
  streamStatus?: string;
  preview?: string;
  thumbnail?: string;
  fallbackVideoUrl?: string;
};

type Props = {
  onUploaded: (data: UploadResult) => void;
  initialFallbackUrl?: string;
};

export default function CloudflareStreamUploader({
  onUploaded,
  initialFallbackUrl = "",
}: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [fallbackUrl, setFallbackUrl] = useState(initialFallbackUrl);
  const [uploading, setUploading] = useState(false);
  const [statusText, setStatusText] = useState(
    "Cloudflare Stream آماده تست است."
  );
  const [progressText, setProgressText] = useState("");
  const [errorText, setErrorText] = useState("");

  async function pollVideoStatus(uid: string) {
    for (let i = 0; i < 30; i++) {
      const res = await fetch(`/api/stream/status/${uid}`, {
        method: "GET",
        cache: "no-store",
      });

      const json = await res.json();

      if (json?.success && json?.readyToStream) {
        return json;
      }

      await new Promise((resolve) => setTimeout(resolve, 4000));
    }

    return null;
  }

  async function handleCloudflareUpload(file: File) {
    setUploading(true);
    setErrorText("");
    setProgressText("در حال دریافت upload URL از Cloudflare...");

    try {
      const createRes = await fetch("/api/stream/create-upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          maxDurationSeconds: 7200,
          requireSignedURLs: false,
          meta: {
            name: file.name,
          },
        }),
      });

      const createJson = await createRes.json();

      if (!createJson?.success || createJson?.provider !== "cloudflare") {
        setStatusText("Cloudflare در دسترس نیست — fallback فعال شد.");
        setErrorText(createJson?.error || "Cloudflare authorization failed.");
        setUploading(false);
        return;
      }

      const uploadURL = createJson.uploadURL as string;
      const uid = createJson.uid as string;

      setProgressText("در حال آپلود مستقیم فایل به Cloudflare Stream...");

      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await fetch(uploadURL, {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        throw new Error(`Upload failed with status ${uploadRes.status}`);
      }

      setProgressText("آپلود انجام شد. در حال بررسی آماده‌شدن ویدیو...");

      const readyJson = await pollVideoStatus(uid);

      if (readyJson?.success) {
        setStatusText("ویدیو با موفقیت در Cloudflare Stream ثبت شد.");

        onUploaded({
          mode: "cloudflare",
          streamUid: uid,
          streamStatus: readyJson.status || "ready",
          preview: readyJson.preview || "",
          thumbnail: readyJson.thumbnail || "",
        });
      } else {
        setStatusText(
          "آپلود انجام شد اما ویدیو هنوز در حال پردازش است. می‌توانید فیلم را ذخیره کنید."
        );

        onUploaded({
          mode: "cloudflare",
          streamUid: uid,
          streamStatus: "processing",
        });
      }
    } catch (error) {
      console.error(error);
      setErrorText("آپلود Cloudflare ناموفق بود. از fallback استفاده کنید.");
      setStatusText("Cloudflare شکست خورد — fallback دستی فعال است.");
    } finally {
      setUploading(false);
      setProgressText("");
    }
  }

  function applyFallbackUrl() {
    if (!fallbackUrl.trim()) {
      setErrorText("ابتدا fallback video URL را وارد کنید.");
      return;
    }

    setErrorText("");
    setStatusText("Fallback حرفه‌ای ثبت شد.");

    onUploaded({
      mode: "fallback",
      fallbackVideoUrl: fallbackUrl.trim(),
    });
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-white">
          Video Upload (Cloudflare Stream + Fallback)
        </h3>
        <p className="text-sm text-white/70 mt-1">
          ابتدا Cloudflare Stream را تست کن. اگر Authorization Error باقی بود،
          فعلاً با fallback URL ادامه بده.
        </p>
      </div>

      <div className="space-y-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          className="block w-full text-sm text-white file:mr-4 file:rounded-xl file:border-0 file:bg-yellow-500 file:px-4 file:py-2 file:text-black"
        />

        <button
          type="button"
          onClick={() => {
            const file = fileInputRef.current?.files?.[0];
            if (!file) {
              setErrorText("ابتدا فایل ویدیویی را انتخاب کنید.");
              return;
            }
            handleCloudflareUpload(file);
          }}
          disabled={uploading}
          className="rounded-xl bg-yellow-500 px-4 py-2 font-semibold text-black disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload to Cloudflare Stream"}
        </button>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-3 space-y-2">
        <label className="block text-sm font-medium text-white">
          Professional Fallback Video URL
        </label>
        <input
          type="text"
          value={fallbackUrl}
          onChange={(e) => setFallbackUrl(e.target.value)}
          placeholder="https://example.com/video.mp4"
          className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-white outline-none"
        />
        <button
          type="button"
          onClick={applyFallbackUrl}
          className="rounded-xl border border-yellow-500 px-4 py-2 text-yellow-400"
        >
          Save Fallback URL
        </button>
      </div>

      <div className="space-y-1 text-sm">
        <p className="text-white/80">{statusText}</p>
        {progressText ? <p className="text-blue-300">{progressText}</p> : null}
        {errorText ? <p className="text-red-400">{errorText}</p> : null}
      </div>
    </div>
  );
}