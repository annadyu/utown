// import { search } from "../../../../services/api/orders.api";
import type { Restaurant } from "../../../../services/types";
import "./food-search.scss";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { searchAdvanced } from "../../../../services/api/orders.api";
import type { AdvancedSearchFilters } from "../../../../services/types";

const SearchFood = () => {
  const [results, setResults] = useState<Restaurant[]>([]);
  const [name, setName] = useState("");
  const [showWindow, setShowWindow] = useState(false);
  const [filter, setFilter] = useState(false);
  const [filters, setFilters] = useState<AdvancedSearchFilters>({});

  useEffect(() => {
    if (showWindow) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [showWindow]);

  useEffect(() => {
    if (!name.trim()) {
      setResults([]);
      return;
    }

    setShowWindow(true);

    const debounse = setTimeout(async () => {
      try {
        const res = await searchAdvanced(name, filters);
        setResults(res.data.content);
        console.log(res.data.content);
      } catch (error) {
        console.log(error)
      }
    }, 500);

    return () => clearTimeout(debounse);
  }, [name, filters]);

  return (
    <div className={`search ${showWindow ? "active" : ""}`}>
      <div className="search-input-wrapper">
        <input
          className={`search-input ${showWindow ? "active" : ""}`}
          type="text"
          value={name}
          onFocus={() => setShowWindow((prev) => !prev)}
          placeholder=" Search for cafes, restaurants and dishes"
          onChange={(event) => setName(event.target.value)}
        />
        <svg
          className="search-icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="11.5"
            cy="11.5"
            r="9.5"
            stroke="#858585"
            strokeWidth="1.5"
          />
          <path
            d="M18.5 18.5L22 22"
            stroke="#858585"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <button
          className={`filter-btn ${filter ? "active" : ""} ${
            showWindow ? "show" : ""
          }`}
          onClick={() => setFilter((prev) => !prev)}
        >
          <svg
            className={`filter ${filter ? "active" : ""}`}
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.5 1.25V4.25M6.5 14.25V22.75"
              stroke="#858585"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect
              x="2.75"
              y="4.25"
              width="7.5"
              height="11.5"
              rx="2"
              stroke="#858585"
              strokeWidth="1.5"
            />

            <path
              d="M17.5 1.25V8.25M17.5 18.25V22.75"
              stroke="#858585"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect
              x="13.75"
              y="8.25"
              width="7.5"
              height="11.5"
              rx="2"
              stroke="#858585"
              strokeWidth="1.5"
            />
          </svg>
        </button>
        {showWindow && filter ? (
          <div className="filter-container">
            <h2>Filter</h2>
            <div className="filter-box">
              <button
                className={`filters-btn ${!filters.category ? "active" : ""}`}
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    category: undefined,
                  }))
                }
              >
                All results
              </button>
              <button
                className={`filters-btn ${
                  filters.category === "Pizza" ? "active" : ""
                }`}
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    category: "Pizza",
                  }))
                }
              >
                Pizza
              </button>
              <button
                className={`filters-btn ${
                  filters.category === "cafe" ? "active" : ""
                }`}
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    category: "cafe",
                  }))
                }
              >
                Cafés
              </button>
              <button
                className={`filters-btn ${
                  filters.category === "FastFood" ? "active" : ""
                }`}
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    category: "FastFood",
                  }))
                }
              >
                FastFood
              </button>
            </div>
            <h3>Sort by</h3>
            <div className="sort-box">
              <button
                className={`filters-btn ${
                  filters.isRecommended === true ? "active" : ""
                }`}
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    isRecommended: !f.isRecommended,
                  }))
                }
              >
                Recommended
              </button>
              <button
                // className={`filters-btn ${
                //   filters.sort === "distance,asc" ? "active" : ""
                // }`}
                // onClick={() =>
                //   setFilters((f) => ({
                //     ...f,
                //     sort:
                //       f.sort === "distance,asc" ? undefined : "distance,asc",
                //   }))
                // }
              >
                Distance
              </button>
              <button
                // className={`filters-btn ${
                //   filters.sort === "rating,desc" ? "active" : ""
                // }`}
                // onClick={() =>
                //   setFilters((f) => ({
                //     ...f,
                //     sort: f.sort === "rating,desc" ? undefined : "rating,desc",
                //   }))
                // }
              >
                Rating
              </button>
            </div>
          </div>
        ) : (
          ""
        )}
        {showWindow && results.length === 0 && (
          <div className={`search-text ${showWindow ? "active" : ""}`}>
            What shall we <br />
            search for?
          </div>
        )}
        {showWindow ? (
          <ul>
            {results.map((r) => (
              <li key={r?.id}>
                <NavLink to={`/user/restaurant/${r.id}`}>
                  <div className="result-box">
                    <img src={r?.imageUrl} alt="" />
                    <div>
                      <h5>{r?.title}</h5>
                      <p>{r?.description}</p>
                      <span>
                        Delivery: {r?.minOrderAmount}won · {r.deliveryTime} mins
                      </span>
                    </div>
                  </div>
                </NavLink>
              </li>
            ))}
          </ul>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default SearchFood;
