"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";

import Filter from "@/components/Filter/page";
import CamperList from "@/components/CamperList/camplist";

import { fetchCampers } from "@/api/camper";

import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/status/status";

import css from "./page.module.css";


type Filters = {
  location: string;
  form: string;
  engine: string;
  transmission: string;
};


const initialFilters: Filters = {
  location: "",
  form: "",
  engine: "",
  transmission: "",
};


export default function CatalogPage() {
  const [filters, setFilters] = useState<Filters>(initialFilters);


  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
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


  const filteredCampers = campers.filter((camper) => {
    return (
      (!filters.location ||
        camper.location
          .toLowerCase()
          .includes(filters.location.toLowerCase())) &&

      (!filters.form ||
        camper.form === filters.form) &&

      (!filters.engine ||
        camper.engine === filters.engine) &&

      (!filters.transmission ||
        camper.transmission === filters.transmission)
    );
  });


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

        {filteredCampers.length === 0 ? (

          <EmptyState
            onClear={clearFilters}
          />

        ) : (

          <>
            <CamperList
              campers={filteredCampers}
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