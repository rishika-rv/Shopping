import React from "react";

function ProductCard({ product, column, board, setBoard }) {
  const moveProduct = (from, to) => {
    setBoard((prev) => ({
      ...prev,
      [from]: prev[from].filter((p) => p !== product),
      [to]: [...prev[to], product],
    }));
  };

  return (
    <div>
      <h4>{product}</h4>

      {column === "wishlist" && (
        <button onClick={() => moveProduct("wishlist", "cart")}>
          Move To Cart
        </button>
      )}

      {column === "cart" && (
        <>
          <button onClick={() => moveProduct("cart", "wishlist")}>
            Wishlist
          </button>
          <button onClick={() => moveProduct("cart", "purchased")}>
            Purchased
          </button>
        </>
      )}

      {column === "purchased" && (
        <button onClick={() => moveProduct("purchased", "cart")}>
          Back To Cart
        </button>
      )}
    </div>
  );
}

export default ProductCard;
