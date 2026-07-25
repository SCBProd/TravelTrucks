import Image from "next/image";

import ButtonLink from "@/components/buttonlink/buttonlink";
import type { CamperListItem } from "@/types/camper";
import { formatCamperLabel, formatCamperLocation } from "@/lib/formatCamper";
import { Icon } from "@/components/Icon/Icon";

import css from "./campercard.module.css";

interface CamperCardProps {
  camper: CamperListItem;
  preload?: boolean;
}

export function CamperCard({
  camper,
  preload = false,
}: CamperCardProps) {
  return (
    <article className={css.card}>
      <div className={css.imageWrap}>
        <Image
          alt={`${camper.name} camper`}
          className={css.image}
          fill
          preload={preload}
          sizes="(max-width: 767px) calc(100vw - 88px), (max-width: 899px) calc(100vw - 176px), 219px"
          src={camper.coverImage}
        />
      </div>

      <div className={css.content}>
        <div className={css.heading}>
          <h2 className={css.name}>{camper.name}</h2>

          <p className={css.price}>
            €{camper.price}
          </p>
        </div>

        <div className={css.meta}>
          <span className={css.metaItem}>
            <Icon name="Rating" size={16} />
            {camper.rating.toFixed(1)} ({camper.totalReviews} Reviews)
          </span>

          <span className={css.metaItem}>
            <Icon name="map" size={16} />
            {formatCamperLocation(camper.location)}
          </span>
        </div>

        <p
          className={css.description}
          title={camper.description}
        >
          {camper.description}
        </p>

        <ul
          className={css.badges}
          aria-label="Camper characteristics"
        >
          <li className={`${css.badge} ${css.fuelBadge}`}>
            <Icon name="bibika" size={20} />
            {formatCamperLabel(camper.engine)}
          </li>

          <li className={`${css.badge} ${css.transmissionBadge}`}>
            <Icon name="peredacha" size={20} />
            {formatCamperLabel(camper.transmission)}
          </li>

          <li className={`${css.badge} ${css.bodyBadge}`}>
            <Icon name="Icons" size={20} />
            {formatCamperLabel(camper.form)}
          </li>
        </ul>

        <ButtonLink
          className={css.detailsButton}
          href={`/catalog/${camper.id}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          Show more
        </ButtonLink>
      </div>
    </article>
  );
}