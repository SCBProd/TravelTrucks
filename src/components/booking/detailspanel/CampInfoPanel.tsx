import { Icon } from "@/components/Icon/Icon";
import {
  formatCamperLabel,
  formatCamperLocation,
  formatCamperMeasurement,
} from "@/lib/formatCamper";
import type { CamperDetails } from "@/types/camper";
import styles from "./CampInfoPanel.module.css";

interface CamperDetailsPanelProps {
  camper: CamperDetails;
}

export function CampInfoPanel({ camper }: CamperDetailsPanelProps) {
  const badges = [
    formatCamperLabel(camper.transmission),
    ...(camper.amenities.includes("ac") ? ["AC"] : []),
    formatCamperLabel(camper.engine),
    ...(camper.amenities.includes("kitchen") ? ["Kitchen"] : []),
    ...(camper.amenities.includes("radio") ? ["Radio"] : []),
    formatCamperLabel(camper.form),
  ];

  const spec = [
    ["Form", formatCamperLabel(camper.form)],
    ["Length", formatCamperMeasurement(camper.length)],
    ["Width", formatCamperMeasurement(camper.width)],
    ["Height", formatCamperMeasurement(camper.height)],
    ["Tank", formatCamperMeasurement(camper.tank)],
    ["Consumption", formatCamperMeasurement(camper.consumption)],
  ];

  return (
    <div className={styles.column}>
      <article className={styles.overview}>
        <h1 className={styles.name}>{camper.name}</h1>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <Icon name="Rating" size={16} />
            {camper.rating.toFixed(1)} ({camper.totalReviews} Reviews)
          </span>
          <span className={styles.metaItem}>
            <Icon name="map" size={16} />
            {formatCamperLocation(camper.location)}
          </span>
        </div>

        <p className={styles.price}>€{camper.price}</p>
        <p className={styles.description}>{camper.description}</p>
      </article>

      <section
        className={styles.details}
        aria-labelledby="vehicle-details-heading"
      >
        <h2 className={styles.detailsHeading} id="vehicle-details-heading">
          Vehicle details
        </h2>

        <ul className={styles.badges} aria-label="Camper features">
          {badges.map((badge) => (
            <li className={styles.badge} key={badge}>
              {badge}
            </li>
          ))}
        </ul>

        <div className={styles.divider} />

        <dl className={styles.spec}>
          {spec.map(([label, value]) => (
            <div className={styles.specification} key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
