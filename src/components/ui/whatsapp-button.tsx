"use client";

import Link from "next/link";

const WA_NUMBER = "6285888058830";
const WA_URL = `https://wa.me/${WA_NUMBER}`;

export function WhatsAppButton({ className }: { className?: string }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center gap-2 bg-yellow-500 text-gray-900 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-400 transition ${className ?? ""}`}
    >
      <span>☎</span> Hubungi via WhatsApp
    </a>
  );
}

export function WhatsAppLink({ className }: { className?: string }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener"
      className={`text-yellow-400 hover:underline ${className ?? ""}`}
    >
      Hubungi via WhatsApp
    </a>
  );
}
