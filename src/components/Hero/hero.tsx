import Link from "next/link";
import css from "./hero.module.css";

export default function Hero() {
  return (
    <section className={css.hero}>
      <div className={css.container}>
        <h1 className={css.heroTitle}>Campers of your dreams</h1>

        <p className={css.heroText}>
          you can find everything you want in our catalog
        </p>

        <Link href="/catalog" className={css.buttonH}>
          <span className={css.btnText}>View Now</span>
        </Link>
      </div>
    </section>
  );
}