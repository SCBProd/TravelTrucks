import type {
  CamperDetails,
  CamperReview,
  BookingRequest,
  BookingResponse,
} from "@/types/camper";


const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;



export async function getCampById(
  camperId: string,
): Promise<CamperDetails | null> {
  const url =
    `${API_BASE_URL}/campers/${encodeURIComponent(camperId)}`;
  const res = await fetch(url);


  if (res.status === 404) {
    return null;
  }


  if (!res.ok) {
    throw new Error(
      `Unable to load camper (${res.status}).`
    );
  }


  return (await res.json()) as CamperDetails;
}




export async function getCampReview(
  camperId: string,
): Promise<CamperReview[]> {


  const url =
    `${API_BASE_URL}/campers/${encodeURIComponent(camperId)}/reviews`;
  const res = await fetch(url);


  if (res.status === 404) {
    return [];
  }


  if (!res.ok) {
    throw new Error(
      `Unable to load reviews (${res.status}).`
    );
  }


  return (await res.json()) as CamperReview[];
}




export async function CBookingReq(
  camperId: string,
  bookingRequest: BookingRequest,
): Promise<BookingResponse> {


  const url =
    `${API_BASE_URL}/campers/${encodeURIComponent(camperId)}/booking-requests`;
  const response = await fetch(
    url,
    {
      method: "POST",
      body: JSON.stringify(bookingRequest),
      headers: {
        "Content-Type": "application/json",
      },
    }
  );


  if (!response.ok) {
    throw new Error(
      `Unable to send booking request (${response.status}).`
    );
  }


  return (await response.json()) as BookingResponse;
}
