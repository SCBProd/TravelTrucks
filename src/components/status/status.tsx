import Image from "next/image";
import notFoundImage from "../../../public/image/not-found.png";

import { Button } from "../buttonlink/buttonlink";
import { Icon } from "../Icon/Icon"

import styles from "./status.module.css";

interface EmptyStateProps {
  onClear: () => void;
}

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <section
      className={styles.emptyState}
      aria-labelledby="catalog-empty-title"
    >
      <Image
        src={notFoundImage}
        alt=""
        className={styles.emptyStateImage}
        placeholder="blur"
        preload
      />

      <h2
        id="catalog-empty-title"
        className={styles.emptyStateTitle}
      >
        No campers found
      </h2>

      <p className={styles.emptyStateDescription}>
        We couldn&apos;t find any campers that match your filters.
        <br />
        Try adjusting your search or clearing some filters.
      </p>

      <div className={styles.emptyStateControls}>
        <Button
          variant="outline"
          className={`${styles.actionButton} ${styles.clearButton}`}
          onClick={onClear}
        >
          <Icon name="X" size={24} />
          Clear filters
        </Button>

        <Button
          className={`${styles.actionButton} ${styles.showAllButton}`}
          onClick={onClear}
        >
          View all campers
        </Button>
      </div>
    </section>
  );
}


interface ErrorStateProps {
  onRetry: () => void;
}

export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <section
      className={styles.errorState}
      role="alert"
    >
      <h2 className={styles.errorTitle}>
        Unable to load campers
      </h2>

      <p className={styles.errorDescription}>
        Check your connection and try again.
      </p>

      <Button onClick={onRetry}>
        Try again
      </Button>
    </section>
  );
}


export function LoadingState() {
  return (
    <div
      className={styles.loadingOverlay}
      role="status"
      aria-live="polite"
    >
     <div className={styles.loadingContainer}>
  <div
    className={styles.loadingSpinner}
    aria-hidden="true"
  />

        <p className={styles.loadingHeading}>
          Loading campers...
        </p>

        <p className={styles.loadingDescription}>
          Please wait while we fetch the best
          <br />
          travel trucks for you
        </p>
      </div>
    </div>
  );
}
