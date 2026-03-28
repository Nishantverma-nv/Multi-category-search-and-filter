import React from "react";

const Results = ({ results }) => {
  return (
    <div className="results-section">
      {results.length === 0 ? (
        <p>No results found</p>
      ) : (
        results.map((item, index) => (
          <div key={index} className="result-card">
            <h3>
              <a href={item.link} target="_blank" rel="noreferrer">
                {item.title}
              </a>
            </h3>
            <p>{item.snippet}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Results;
