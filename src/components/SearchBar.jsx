import { useState, useEffect } from "react";

function SearchBar({ board, setBoard }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!query.trim()) {
        setSuggestions([]);
        return;
      }
      try {
        const res = await fetch(
          `https://api.frontendeval.com/fake/food/${query}`,
        );
        const data = await res.json();
        setSuggestions(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchSuggestions();
  }, [query]);

  const addProduct = (product) => {
    console.log('Adding product:', product)
    const exist =
      board.wishlist.includes(product) ||
      board.cart.includes(product) ||
      board.purchased.includes(product);

    if (exist) return;

    setBoard((prev) => ({
      ...prev,
      wishlist: [...prev.wishlist, product],
    }));
    console.log('Updated wishlist:', product)
    setQuery("");
    setSuggestions([]);
  };

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Search for food..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {suggestions.length > 0 && (
          <ul>
            {suggestions.map((suggestion) => (
              <li key={suggestion} onClick={() => addProduct(suggestion)}>
                {suggestion}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default SearchBar;
