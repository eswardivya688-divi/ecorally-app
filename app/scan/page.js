"use client";

import { useRouter } from "next/navigation";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";

export default function ScanPage() {
  const router = useRouter();

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: 250,
      },
      false
    );

    scanner.render(
      (decodedText) => {
        alert("Scanned QR: " + decodedText);

        localStorage.setItem("lastScannedQR", decodedText);

        scanner.clear().catch(() => {});
        router.push("/story");
      },
      (error) => {
        // ignore scan errors
      }
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, [router]);

  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-green-700 mb-8">
        Scan Dustbin QR
      </h1>

      <div
        id="reader"
        className="w-full max-w-md bg-white p-4 rounded-2xl shadow-lg"
      ></div>

      <p className="mt-6 text-gray-700 text-center max-w-md">
        Scan any EcoRally dustbin QR to continue.
      </p>
    </main>
  );
}