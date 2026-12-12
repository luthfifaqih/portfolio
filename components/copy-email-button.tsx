"use client";

import { Copy } from "lucide-react";
import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Alamat email tersalin.");
    } catch {
      setMessage("Gagal menyalin. Silakan salin alamat email di atas secara manual.");
    }
  };

  return (
    <>
      <button type="button" onClick={copy} className="button button-ghost-on-solid noscript:hidden">
        <Copy className="size-5" aria-hidden="true" />
        Salin email
      </button>
      <p role="status" className="order-last min-h-6 w-full">
        {message}
      </p>
    </>
  );
}
