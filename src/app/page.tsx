import { Inter } from "next/font/google";
import { faces } from "../data/faces";
import FaceRow from "../components/faces_row";

const inter = Inter({ subsets: ["latin"], weight: ["400", "700"] });

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center gap-12 p-8">
      <h1 className={`${inter.className} text-4xl text-left pl-4`}>
        Dette er ansikt_nettside
      </h1>

      {/* Første rad med 5 ansikter */}
      <FaceRow faces={faces.slice(0, 5)} />
      <FaceRow faces={faces.slice(5, 10)} />
      <FaceRow faces={faces.slice(0, 5)} />

      {/* Du kan lage flere rader hvis du vil */}
      {/* <FaceRow faces={faces.slice(5, 10)} /> */}
    </div>
  );
}
