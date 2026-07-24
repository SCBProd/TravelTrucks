"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import Filter from "@/components/Filter/page";
import CamperList from "@/components/CamperList/camplist";
import { fetchCampers } from "@/api/camper";

import css from "./page.module.css";

export default function CatalogPage() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["campers"],
    queryFn: fetchCampers,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.page < lastPage.totalPages
        ? lastPage.page + 1
        : undefined;
    },
  });

  const campers =
    data?.pages.flatMap((page) => page.campers) ?? [];

  return (
    <main className={css.catalog}>
      <aside className={css.filter}>
        <Filter />
      </aside>

      <section className={css.campers}>
        <CamperList campers={campers} />

        {hasNextPage && (
          <button 
            className={ css.loadMore}
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        )}
      </section>
    </main>
  );
}