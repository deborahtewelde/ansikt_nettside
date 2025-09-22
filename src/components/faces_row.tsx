"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Face } from "../data/faces_interface";

interface FaceRowProps {
  faces: Face[];
}

function DeborahImage({ face }: { face: Face }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href="/Me_deb">
      <Image
        src={hovered && face.hoverImage ? face.hoverImage : face.image}
        alt={face.title || "Face image"}
        width={200}
        height={200}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="cursor-pointer hover:scale-105 hover:brightness-110 transition-all duration-200"
      />
    </Link>
  );
}

export default function FaceRow({ faces }: FaceRowProps) {
  return (
    <div className="flex gap-8 justify-center flex-wrap">
      {faces.map((face, index) =>
        face.title === "Deborah image" ? (
          <DeborahImage key={index} face={face} />
        ) : (
          <Image
            key={index}
            src={face.image}
            alt={face.title || "Face image"}
            width={150}
            height={150}
            className="cursor-pointer hover:scale-105 hover:brightness-110 transition-transform duration-200"
          />
        )
      )}
    </div>
  );
}
