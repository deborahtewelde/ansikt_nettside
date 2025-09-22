import Image from "next/image";
import { Face } from "../data/faces_interface";

export default function presentFace({ title, image }: Face) {
  return (
    <div>
      {image && (
        <Image
          src={image}
          alt={title || "Face image"}
          width={200}
          height={58}
          // className="mb-4 rounded"
        />
      )}
    </div>
  );
}
