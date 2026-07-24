import { CamperCard } from "@/components/CamperCard/campercard";
import type { CamperListItem } from "@/types/camper";
import css from "./camplist.module.css";


interface CamperListProps {
    campers: CamperListItem[];
}


export default function CamperList({ campers }: CamperListProps) {

    return (
        <section className={css.list}>

            {campers.map((camper, index) => (
                <CamperCard
                    key={camper.id}
                    camper={camper}
                    preload={index === 0}
                />
            ))}

        </section>
    );
}