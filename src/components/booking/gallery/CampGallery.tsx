"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { CamperImage } from "@/types/camper";
import styles from "./CampGallery.module.css";

interface CamperGalleryProps {
  camperName: string;
  images: CamperImage[];
}

export function CampGallery ({ camperName, images }: CamperGalleryProps) {
  const orderedImages = useMemo(
    () => [...images].sort((first, second) => first.order - second.order),
    [images],
  );
  const visibleImages = orderedImages.slice(0, 4);
  const [selectedImageId, setSelectedImageId] = useState(
    visibleImages[0]?.id ?? "",
  );
  const selectedImage =
    visibleImages.find((image) => image.id === selectedImageId) ??
    visibleImages[0];

  if (!selectedImage) {
    return null;
  }

  const selectedImageIndex = visibleImages.findIndex(
    (image) => image.id === selectedImage.id,
  );

  return (
    <section className={styles.gallery} aria-label={`${camperName} gallery`}>
      <div className={styles.mainImage}>
        <Image
          alt={`${camperName}, image ${selectedImageIndex + 1}`}
          fill
          loading="eager"
          sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1439px) 49vw, 638px"
          src={selectedImage.original}
        />
      </div>

      <ul className={styles.thumbnails}>
        {visibleImages.map((image, index) => {
          const isSelected = image.id === selectedImage.id;

          return (
            <li key={image.id}>
              <button
                aria-label={`Show ${camperName} image ${index + 1}`}
                aria-pressed={isSelected}
                className={`${styles.thumbnail} ${
                  isSelected ? styles.selectedThumbnail : ""
                }`}
                onClick={() => setSelectedImageId(image.id)}
                type="button"
              >
                <Image
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="136px"
                  src={image.thumb}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
