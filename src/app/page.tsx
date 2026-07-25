import Hero from "@/components/Hero/hero";
import css from "./page.module.css";

export default function Home() {
  return (
    <main className={css.page}>
      <Hero />
    </main>
  );
}