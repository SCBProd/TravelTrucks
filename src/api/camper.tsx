import axios from "axios";
import type { CamperListResponse } from "@/types/camper";

export type CamperFilters = {
  location: string;
  form: string;
  engine: string;
  transmission: string;
};

const api = axios.create({
  baseURL: "https://campers-api.goit.study",
});

export const fetchCampers = async ({
  pageParam = 1,
  filters,
}: {
  pageParam: number;
  filters: CamperFilters;
}): Promise<CamperListResponse> => {
  const activeFilters = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value),
  );

  const { data } = await api.get<CamperListResponse>("/campers", {
    params: {
      page: pageParam,
      perPage: 4,
      ...activeFilters,
    },
  });

  return data;
};


