import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BForm } from "@/components/booking/bookingForm/BForm";
import { CamperReview } from "@/components/booking/review/CampReview";
import { CampGallery } from "@/components/booking/gallery/CampGallery";
import { CampInfoPanel } from "@/components/booking/detailspanel/CampInfoPanel";

import { getCampById, getCampReview } from "@/lib/campers";

import styles from "./page.module.css";

type CamperDetailsPageProps = {
  params: Promise<{
    camperId: string;
  }>;
};


export async function generateMetadata({
  params,
}: CamperDetailsPageProps): Promise<Metadata> {

  const { camperId } = await params;

  console.log("METADATA ID:", camperId);

  const camper = await getCampById(camperId);

  if (!camper) {
    return {
      title: "Camper not found",
    };
  }

  return {
    title: camper.name,
    description: camper.description,
  };
}


export default async function CamperDetailsPage({
  params,
}: CamperDetailsPageProps) {

  console.log("RAW PARAMS:", params);

  const { camperId } = await params;

  console.log("PAGE CAMPER ID:", camperId);


  const camper = await getCampById(camperId);

  console.log("PAGE CAMPER:", camper);


  if (!camper) {
    return <h1>CAMPER NOT FOUND</h1>;
  }


  const camperFeedback = await getCampReview(camper.id);


  return (
    <main className={styles.wrapper}>
      <div className={styles.container}>

        <div className={styles.topSection}>

          <CampGallery
            camperName={camper.name}
            images={camper.gallery}
          />

          <CampInfoPanel camper={camper} />

        </div>


        <div className={styles.bottomSection}>

          <CamperReview reviews={camperFeedback} />


          <div className={styles.reservationBox}>
            <BForm camperId={camper.id} />
          </div>

        </div>

      </div>
    </main>
  );
}