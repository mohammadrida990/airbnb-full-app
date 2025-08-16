"use client";

import { useState } from "react";
// import { IKContext, IKUpload } from "@imagekit/next";
import { ImageKitProvider, IKUpload } from "imagekitio-next";
import Image from "next/image";
import { FaSpinner } from "react-icons/fa";
import toast from "react-hot-toast";

const ImageUpload = ({
  onChange,
  value,
}: {
  onChange: (v: string) => void;
  value: string;
}) => {
  const [url, setUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  return (
    <ImageKitProvider
      publicKey={process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!}
      urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT!}
      authenticator={async () => {
        const res = await fetch("/api/imagekit-auth");
        return res.json();
      }}
    >
      <IKUpload
        fileName="test.jpg"
        folder="/airbnb/images"
        onSuccess={(res) => {
          setUrl(res.url);
          onChange(res.url);
          setUploading(false);
          toast.success("Upload success");
        }}
        onUploadStart={() => setUploading(true)}
        onError={(err) => {
          console.error("Upload error:", err);
          toast.error("Upload failed");
        }}
      />

      {uploading && (
        <>
          <FaSpinner size={24} className="animate-spin" />

          <span>Uploading...</span>
        </>
      )}

      {url && !uploading && (
        <div className="relative mt-4 h-[150px]">
          <Image alt="" fill src={url} className="rounded w-48 object-cover" />
        </div>
      )}
    </ImageKitProvider>
  );
};

export default ImageUpload;
