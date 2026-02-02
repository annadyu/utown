import { searchDish } from "../../../../services/api/orders.api";
import type { Restaurant } from "../../../../services/types";
import "./dish-search.scss"
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const SearchDish = () => {
  const [results, setResults] = useState<Restaurant[]>([]);
  const [name, setName] = useState("");
  const [showWindow, setShowWindow] = useState(false);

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
        const res = await searchDish(name);
        setResults(res.data.content);
        console.log(res.data.content);
      } catch (error) {
        console.log(error)
      }
    }, 500);

    return () => clearTimeout(debounse);
  }, [name]);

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

export default SearchDish;
