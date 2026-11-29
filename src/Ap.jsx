import './App.css';
import { useState } from "react";
import worldMap from "./assets/worldMap.png";
import { useCountries } from "./helpers/Fetch.jsx";


    const alleLanden = Array.from({length: 250}, (_, i) => ({
        id: i + 1,
        naam: `land ${i + 1}`,
        vlag: i % 2 === 0? " ": " " ,
        continent: i % 2 === 0 ? "Europa" : "Azië",
    }));

    function CountriesList() {
        const {countries, loading} = useCountries;

        return (
            <>
                <div className="content">
                    <img src={worldMap} alt="World Map"/>
                    <h1>world regions</h1>
                    <h2>Countries list</h2>
                </div>
                <button type="button" onClick={() => console.log("knop geklikt")}>
                    Filter
                </button>
                {loading ? (
                    <p> landen Laden...</p>
                ) : (
                    <>
                        <p>Totaal aantal landen: {countries.length}</p>
                        <ul>
                            {countries.map((country, index) => {
                                const populatie = country.populatie ?? country.population;
                                const naam = country.naam ?? country.name;
                                const vlag = country.vlag ?? country.flag;

                                return (
                                    <li key={country.id ?? naam ?? index}>
                                        <span>{vlag}</span><strong>{naam}</strong> - Populatie:{" "}
                                        {populatie != null
                                            ? populatie.toLocaleString("nl-NL")
                                            : "Onbekend"}
                                    </li>
                                );
                            })}
                        </ul>
                    </>
                )}
            </>
        );
    }




export default CountriesList;

