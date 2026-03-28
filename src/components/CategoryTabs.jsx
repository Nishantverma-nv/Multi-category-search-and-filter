import React from "react";

const categories = ["all", "books", "movies"];

const CategoryTabs = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="tabs">
      {categories.map((cat) => (
        <button
          key={cat}
          className={selectedCategory === cat ? "active-tab" : ""}
          onClick={() => setSelectedCategory(cat)}
        >
          {cat.toUpperCase()}
        </button>
      ))}
    </div>
  );  
  
};

export default CategoryTabs;
