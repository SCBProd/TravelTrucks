import { Icon } from "@/components/Icon/Icon";
import type { CamperReview } from "@/types/camper";
import styles from "./CampReview.module.css";

interface CamperReviewsProps {
  reviews: CamperReview[];
}

export function CamperReview({ reviews }: CamperReviewsProps) {
  return (
    <section className={styles.reviews} aria-labelledby="reviews-heading">
      <h2 className={styles.heading} id="reviews-heading">
        Reviews
      </h2>

      <ul className={styles.list}>
        {reviews.map((review) => {
          const rating = Math.min(
            5,
            Math.max(0, Math.round(review.reviewer_rating)),
          );

          return (
            <li className={styles.card} key={review.id}>
              <div className={styles.reviewer}>
                <span className={styles.avatar} aria-hidden="true">
                  {review.reviewer_name.charAt(0).toUpperCase()}
                </span>

                <div>
                  <h3 className={styles.name}>{review.reviewer_name}</h3>
                  <div
                    className={styles.rating}
                    aria-label={`${rating} out of 5 stars`}
                    role="img"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Icon
                        key={index}
                        name={index < rating ? "Rating" : "Rating1"}
                        size={16}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p className={styles.comment}>{review.comment}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
