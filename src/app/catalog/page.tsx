"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

import Filter from "@/components/Filter/page";
import CamperList from "@/components/CamperList/camplist";

import { fetchCampers, type CamperFilters } from "@/api/camper";

import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/status/status";

import css from "./page.module.css";


const initialFilters: CamperFilters = {
  location: "",
  form: "",
  engine: "",
  transmission: "",
};


export default function CatalogPage() {
  const [filters, setFilters] = useState<CamperFilters>(initialFilters);


  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["campers", filters],
    queryFn: ({ pageParam }) => fetchCampers({ pageParam, filters }),
    initialPageParam: 1,

    getNextPageParam: (lastPage) => {
      return lastPage.page < lastPage.totalPages
        ? lastPage.page + 1
        : undefined;
    },
  });


  const campers =
    data?.pages.flatMap((page) => page.campers) ?? [];


  const clearFilters = () => {
    setFilters(initialFilters);
  };


  if (isLoading) {
    return <LoadingState />;
  }


  if (isError) {
    return (
      <ErrorState
        onRetry={() => refetch()}
      />
    );
  }


  return (
    <main className={css.catalog}>

      <aside className={css.filter}>
        <Filter
          onFilter={setFilters}
        />
      </aside>


      <section className={css.campers}>

        {campers.length === 0 ? (

          <EmptyState
            onClear={clearFilters}
          />

        ) : (

          <>
            <CamperList
              campers={campers}
            />


            {hasNextPage && (
              <button
                className={css.loadMore}
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage
                  ? "Loading..."
                  : "Load more"}
              </button>
            )}
          </>
        )}

      </section>

    </main>
  );
}
