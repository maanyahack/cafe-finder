function SearchBar({ search, setSearch, setSubmittedSearch }) {
    return (
        <section className="search-bar">
            <h2 className="search-title">
                Discover cafes around you
            </h2>

            <p className="search-description">
                Find your perfect coffee spot
            </p>

            <form className="search-form" onSubmit={(e) => {
                // setsubmittedSearch to the current value of search when the form is submitted
            e.preventDefault();
            setSubmittedSearch(search);
    }}>
                <input
                    type="text"
                    placeholder="Search cafes or locations..."
                    className="search-input"
                    value={search}
                    // set the search state to the current value of the input field when it changes
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit" className="search-button">
                    Search
                </button>
                <button type="button" className="clear-button" onClick={() => {
                    setSearch('');
                    setSubmittedSearch('');
                }}>
                    Clear
                </button>
            </form>
        </section>
    );
}

export default SearchBar;
