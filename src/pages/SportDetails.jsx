import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function SportDetails() {
    const { id } = useParams();

    const [sport, setSport] = useState(null);

    useEffect(() => {
        getSport();
    }, []);

    async function getSport() {
        try {
            const response = await api.get(`/sports/${id}`);

            setSport(response.data);
        } catch (error) {
            console.log(error);
        }
    }

    if (!sport) {
        return <h2>Loading...</h2>;
    }

    return (
        <div className="details">
            <img src={sport.image} alt={sport.name} />

            <h1>{sport.name}</h1>

            <p>{sport.description}</p>

            <h3>Country of Origin</h3>
            <p>{sport.country}</p>

            <h3>Category</h3>
            <p>{sport.category}</p>

            <h3>Best Season to Play</h3>
            <p>{sport.bestSeasonToPlay}</p>

            <h3>Duration</h3>
            <p>{sport.duration}</p>

            <h3>Physical Intensity</h3>
            <p>{sport.physicalIntensity}</p>

            <h3>Players Required</h3>
            <p>{sport.playersRequired}</p>

            <h3>Equipment Needed</h3>
            <p>{sport.equipment}</p>

            <h3>Difficulty</h3>
            <p>{sport.difficulty}</p>

            <h3>Rating</h3>
            <p>⭐ {sport.rating}</p>

            <h3>Famous For</h3>
            <p>{sport.famousFor}</p>

            <h3>Top Highlights</h3>

            <ul>
                {sport.highlights && sport.highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

export default SportDetails;
