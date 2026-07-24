"use client";
import { Icon } from "@/components/Icon/Icon";

import { useState, type FormEvent } from "react";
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

export default function Filter() {
    const [filters, setFilters] = useState<Filters>(initialFilters);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        console.log("Search filters:", filters);
    };

    const handleClear = () => {
        setFilters(initialFilters);
    };

    return (
        <section className={css.test}>
            <form className={css.test1} onSubmit={handleSubmit}>

                <p className={css.Tsecond}>Location</p>

                <div className={css.locationField}>
                    <Icon name="map" size={20} />
                    <input
                        autoComplete="address-level2"
                        id="catalog-location"
                        type="text"
                        placeholder="City"
                        value={filters.location}
                        onChange={(event) =>
                            setFilters({
                                ...filters,
                                location: event.target.value,
                            })
                        }
                    />
                </div>


                <p className={css.Tprime}>Filter</p>


                <p className={css.Tsecond}>Camper form</p>

                <div className={css.radioGroup}>
                    {[
                        ["alcove", "Alcove"],
                        ["panel_van", "Panel Van"],
                        ["integrated", "Integrated"],
                        ["semi_integrated", "Semi Integrated"],
                    ].map(([value, label]) => (
                        <label className={css.radioLabel} key={value}>
                            <input
                                type="radio"
                                name="camper"
                                value={value}
                                checked={filters.form === value}
                                onChange={() =>
                                    setFilters({
                                        ...filters,
                                        form: value,
                                    })
                                }
                            />

                            <span className={css.radioCustom}></span>
                            <span>{label}</span>
                        </label>
                    ))}
                </div>


                <p className={css.Tsecond}>Engine</p>

                <div className={css.radioGroup}>
                    {[
                        ["diesel", "Diesel"],
                        ["petrol", "Petrol"],
                        ["hybrid", "Hybrid"],
                        ["electric", "Electric"],
                    ].map(([value, label]) => (
                        <label className={css.radioLabel} key={value}>
                            <input
                                type="radio"
                                name="engine"
                                value={value}
                                checked={filters.engine === value}
                                onChange={() =>
                                    setFilters({
                                        ...filters,
                                        engine: value,
                                    })
                                }
                            />

                            <span className={css.radioCustom}></span>
                            <span>{label}</span>
                        </label>
                    ))}
                </div>


                <p className={css.Tsecond}>Transmission</p>

                <div className={css.radioGroup}>
                    {[
                        ["automatic", "Automatic"],
                        ["manual", "Manual"],
                    ].map(([value, label]) => (
                        <label className={css.radioLabel} key={value}>
                            <input
                                type="radio"
                                name="transmission"
                                value={value}
                                checked={filters.transmission === value}
                                onChange={() =>
                                    setFilters({
                                        ...filters,
                                        transmission: value,
                                    })
                                }
                            />

                            <span className={css.radioCustom}></span>
                            <span>{label}</span>
                        </label>
                    ))}
                </div>


                <div className={css.buttonCon}>

                    <button
                        className={css.buttonS}
                        type="submit"
                    >
                        Search
                    </button>


                    <button
                        className={css.buttonC}
                        type="button"
                        onClick={handleClear}
                    >
                        X Clear filter
                    </button>

                </div>

            </form>
        </section>
    );
}