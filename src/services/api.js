export const fetchResults = async (query, category) => {
  let url = "";

  if (category === "books") {
    url = `https://openlibrary.org/search.json?q=${query}`;
  } else if (category === "movies") {
    url = `https://www.omdbapi.com/?s=${query}&apikey=4fe3802`;
  } else {
    url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${query}&format=json&origin=*`;
  }

  const response = await fetch(url);
  const data = await response.json();

  if (category === "books") {
    return data.docs?.map((item) => ({
      title: item.title,
      snippet: item.author_name?.join(", ") || "No author info",
      link: `https://openlibrary.org${item.key}`,
    })) || [];
  }

  if (category === "movies") {
    return data.Search?.map((item) => ({
      title: item.Title,
      snippet: `Year: ${item.Year}`,
      link: `https://www.imdb.com/title/${item.imdbID}`,
    })) || [];
  }

  return data.query?.search?.map((item) => ({
    title: item.title,
    snippet: item.snippet.replace(/<\/?[^>]+(>|$)/g, ""),
    link: `https://en.wikipedia.org/wiki/${item.title.replace(/ /g, "_")}`,
  })) || [];
};
