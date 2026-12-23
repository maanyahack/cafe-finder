
import './App.css';
import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import SearchBar from './components/Searchbar.jsx';
import CafeCard from './components/CafeCard.jsx';

function App() {
    const [search, setSearch] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [minRating, setMinRating] = useState(0);
    const [selectedPrice, setSelectedPrice] = useState("all");

    const clearFilters = () => {
        setSearch('');
        setSubmittedSearch('');
        setMinRating(0);
        setSelectedPrice("all");
        setShowFilters(false);
    };

    const cafes = [
        {
            id: 1,
            name: "Cafe A",
            location: "C-Scheme, Jaipur",
            rating: 4.5,
            description: "Cozy coffee spot",
            hours: "8 AM - 8 PM",
            price: "₹200 - ₹500",
            contact: "9876543210",
            priceCategory: "moderate"
        },
        {
            id: 2,
            name: "Cafe B",
            location: "Malviya Nagar, Jaipur",
            rating: 3.5,
            description: "Great place for friends",
            hours: "9 AM - 10 PM",
            price: "₹150 - ₹400",
            contact: "9876543211",
            priceCategory: "budget"
        },
        {
            id: 3,
            name: "Cafe C",
            location: "Vaishali, Jaipur",
            rating: 5.0,
            description: "Relaxing environment",
            hours: "10 AM - 9 PM",
            price: "₹550 - ₹900",
            contact: "9876543212",
            priceCategory: "premium"
        }
    ];

    const filteredCafes = cafes.filter((cafe) => {
        const matchesSearch =
            cafe.name.toLowerCase().includes(submittedSearch.toLowerCase()) ||
            cafe.location.toLowerCase().includes(submittedSearch.toLowerCase());

        const matchesRating = cafe.rating >= minRating;

        const matchesPrice =
            selectedPrice === "all" ||
            cafe.priceCategory === selectedPrice;

        return matchesSearch && matchesRating && matchesPrice;
    });

    return (
        <>
            <Navbar />

            <SearchBar
                search={search}
                setSearch={setSearch}
                setSubmittedSearch={setSubmittedSearch}
            />

            <div className="filter-section">

                <button
                    className="filter-button"
                    onClick={() => setShowFilters(prev => !prev)}
                >
                    <span>☷</span>
                    Filters
                </button>

                {showFilters && (
                    <div className="filters">

                        <div className="filter-group">
                            <label>Minimum Rating</label>

                            <select
                                value={minRating}
                                onChange={(e) => setMinRating(Number(e.target.value))}
                            >
                                <option value="0">All ratings</option>
                                <option value="3">3+ stars</option>
                                <option value="4">4+ stars</option>
                                <option value="4.5">4.5+ stars</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>Price Range</label>

                            <select
                                value={selectedPrice}
                                onChange={(e) => setSelectedPrice(e.target.value)}
                            >
                                <option value="all">All prices</option>
                                <option value="budget">Budget</option>
                                <option value="moderate">Moderate</option>
                                <option value="premium">Premium</option>
                            </select>
                        </div>

                        <button
                            className="clear-filters-button"
                            onClick={clearFilters}
                        >
                            Clear All Filters
                        </button>

                    </div>
                )}

            </div>

            <section className="cafe-list">

                {filteredCafes.length === 0 ? (
                    <div className="no-results">
                        <h3>No results found</h3>
                        <p>No cafes found.</p>
                        <p>Try changing your search or filters.</p>
                    </div>
                ) : (
                    filteredCafes.map((cafe) => (
                        <CafeCard
                            key={cafe.id}
                            name={cafe.name}
                            location={cafe.location}
                            rating={cafe.rating}
                            description={cafe.description}
                            hours={cafe.hours}
                            price={cafe.price}
                            contact={cafe.contact}
                        />
                    ))
                )}

            </section>
        </>
    );
}

export default App;
