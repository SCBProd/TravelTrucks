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
  const url = `${API_BASE_URL}/campers/${encodeURIComponent(camperId)}`;

  console.log("REQUEST:", url);

  const res = await fetch(url);

  console.log("RESPONSE:", res.status);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Unable to load camper (${res.status}).`);
  }

  return (await res.json()) as CamperDetails;
}


export async function getCampReview(
  camperId: string,
): Promise<CamperReview[]> {
  const url = `${API_BASE_URL}/campers/${encodeURIComponent(camperId)}/reviews`;

  console.log("REVIEWS REQUEST:", url);

  const res = await fetch(url);

  console.log("REVIEWS RESPONSE:", res.status);

  if (res.status === 404) {
    return [];
  }

  if (!res.ok) {
    throw new Error(`Unable to load reviews (${res.status}).`);
  }

  return (await res.json()) as CamperReview[];
}


export async function CBookingReq(
  camperId: string,
  bookingRequest: BookingRequest,
): Promise<BookingResponse> {
  const res = await fetch(
    `${API_BASE_URL}/campers/${encodeURIComponent(camperId)}/booking-requests`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingRequest),
    },
  );

  if (!res.ok) {
    throw new Error(
      `Unable to send booking request (${res.status}).`,
    );
  }

  return (await res.json()) as BookingResponse;
}