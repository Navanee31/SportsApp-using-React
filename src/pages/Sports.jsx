import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import SportCard from "../components/SportCard";
import { Link } from "react-router-dom";

function Sports() {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get("category") || "All";

    const [category, setCategory] = useState(initialCategory);
    const [difficulty, setDifficulty] = useState("All");
    const [sports, setSports] = useState([]);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");

    useEffect(() => {
        getSports();
    }, []);

    useEffect(() => {
        const cat = searchParams.get("category");
        if (cat) {
            setCategory(cat);
        }
    }, [searchParams]);

    async function getSports() {
        try {
            const response = await api.get("/sports");
            setSports(response.data);
        } catch (error) {
            console.log(error);
        }
    }

    async function deleteSport(id) {
        await api.delete(`/sports/${id}`);
        setSports(
            sports.filter((sport) => sport.id !== id),
        );
    }

    const filteredSports = sports.filter((sport) => {
        const searchMatch = sport.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const categoryMatch =
            category === "All" || sport.category === category;

        const difficultyMatch = difficulty === "All" || sport.difficulty === difficulty;

        return searchMatch && categoryMatch && difficultyMatch;
    });

    let finalSports = [...filteredSports];

    if (sort === "high") {
        finalSports.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "low") {
        finalSports.sort((a, b) => a.rating - b.rating);
    }

    return (
        <>
            <div className="destinations-header">
                <h1>Popular Sports</h1>
                <p className="destinations-count">
                    {finalSports.length} sports found
                </p>
            </div>

            <Link to="/add-sport" className="add-btn" id="add-sport-btn">
                + Add Sport
            </Link>

            <div className="filters" id="filters-bar">
                <input
                    type="text"
                    placeholder="🔍 Search Sport..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    id="search-input"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    id="category-filter"
                >
                    <option>All</option>
                    <option>Team Sport</option>
                    <option>Individual Sport</option>
                    <option>Water Sport</option>
                    <option>Combat Sport</option>
                    <option>Racquet Sport</option>
                    <option>Track & Field</option>
                    <option>Winter Sport</option>
                    <option>Extreme Sport</option>
                    <option>Indoor Sport</option>
                </select>

                <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    id="difficulty-filter"
                >
                    <option>All</option>
                    <option>Beginner</option>
                    <option>Medium</option>
                    <option>Advanced</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    id="sort-filter"
                >
                    <option value="">Sort Rating</option>
                    <option value="high">High To Low</option>
                    <option value="low">Low To High</option>
                </select>
            </div>

            <div className="destinations" id="sports-grid">
                {finalSports.map((sport) => (
                    <SportCard
                        key={sport.id}
                        sport={sport}
                        onDelete={deleteSport}
                    />
                ))}
            </div>

            {finalSports.length === 0 && sports.length > 0 && (
                <div className="no-results">
                    <h2>No sports found</h2>
                    <p>Try adjusting your filters or search term.</p>
                </div>
            )}
        </>
    );
}

export default Sports;
