import axios from "axios";
import type { CamperListResponse ,  } from "@/types/camper";

const api = axios.create({
  baseURL: "https://campers-api.goit.study",
});

export const fetchCampers = async ({
  pageParam = 1,
}: {
  pageParam: number;
}): Promise<CamperListResponse> => {
  const { data } = await api.get<CamperListResponse>("/campers", {
    params: {
      page: pageParam,
      perPage: 4,
    },
  });

  return data;
};


