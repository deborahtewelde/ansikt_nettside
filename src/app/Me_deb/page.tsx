import Image from "next/image";
import Link from "next/link";

export default function Me_deg() {
  return (
    <main className="flex flex-col items-center gap-16">
      {/* Video som fullbredde header */}
      <div className="w-full h-[400px] relative overflow-hidden">
        <video
          src="/mallorca_video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        {/* Hvis du vil ha tekst over videoen */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg text-center"></h1>
        </div>
      </div>

      <Link
        href="/"
        className="mt-6 text-blue-500 hover:underline text-lg font-medium"
      >
        {/*Tilbake til forsiden */}
      </Link>
    </main>
  );
}
