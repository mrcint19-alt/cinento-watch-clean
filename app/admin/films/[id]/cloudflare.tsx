'use client';

import { useRef, useState } from "react";

type UploadResult = {
  mode: "cloudflare" | "fallback";
  streamUid?: string;
  streamStatus?: string;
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
  const [statusText, setStatusText] = useState("Cloudflare Stream آماده تست است.");
  const [errorText, setErrorText] = useState("");

  async function handleCloudflareUpload(file: File) {
    setUploading(true);
    setErrorText("");

    try {
      const createRes = await fetch("/api/stream/create-upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          maxDurationSeconds: 7200,
          requireSignedURLs: false,
          meta: { name: file.name },
        }),
      });

      const createJson = await createRes.json();

      if (!createJson?.success || createJson?.provider !== "cloudflare") {
        setErrorText(createJson?.error || "Cloudflare authorization failed.");
        setUploading(false);
        return;
      }

      const uploadURL = createJson.uploadURL as string;
      const uid = createJson.uid as string;

      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await fetch(uploadURL, {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        throw new Error(`Upload failed with status ${uploadRes.status}`);
      }

      onUploaded({
        mode: "cloudflare",
        streamUid: uid,
        streamStatus: "processing",
      });

      setStatusText("آپلود انجام شد.");
    } catch (error) {
      console.error(error);
      setErrorText("آپلود Cloudflare ناموفق بود. از fallback استفاده کنید.");
    } finally {
      setUploading(false);
    }
  }

  function applyFallbackUrl() {
    if (!fallbackUrl.trim()) {
      setErrorText("ابتدا fallback video URL را وارد کنید.");
      return;
    }

    setErrorText("");
    setStatusText("Fallback ثبت شد.");

    onUploaded({
      mode: "fallback",
      fallbackVideoUrl: fallbackUrl.trim(),
    });
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-white">Video Upload</h3>
        <p className="text-sm text-white/70 mt-1">
          Cloudflare Stream یا fallback URL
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

      <div className="space-y-2">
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

      <div className="text-sm">
        <p className="text-white/80">{statusText}</p>
        {errorText ? <p className="text-red-400">{errorText}</p> : null}
      </div>
    </div>
  );
}