import './App.css';
import {useEffect, useState} from "react";
import worldMap from "./assets/worldMap.png";
import regionColors from "./helpers/RegionColors.jsx";


function App() {
    const [countries, setCountries] = useState([]);


    useEffect(() => {
        async function getCountry() {

            const response = await fetch(
                "https://countries.dev/countries"
            );

            const data = await response.json();
            console.log(countries[0]);
            setCountries(data);
        }

        getCountry();
    }, []);

    function handleSubmit(evt) {
        console.log(countries);
    }
    return (
<>
        <div className="content">
            <img src={worldMap} alt="World Map"/>
            <h1>world regions</h1>
            <h2>Countries list</h2>

            <ul>
                {countries
                    .sort((a, b) => b.population - a.population)
                    .map((country) => {
                        console.log(
                            country.name,
                            country.region,
                            regionColors[country.region]
                        );

                        return (
                            <li key={country.cioc}
                                style={{
                                    color: regionColors[country.region],
                                    border: `1px solid ${regionColors[country.region]}`
                                }}
                                >
                        <h3
                            style={{ color: regionColors[country.region] }}>
                            {country.name}-has a population of {country.population} people and is part of {country.region}
                        </h3>

                            </li>




                    );

                    })}


            </ul>






</div>

    </>

    );
}

        export default App;


