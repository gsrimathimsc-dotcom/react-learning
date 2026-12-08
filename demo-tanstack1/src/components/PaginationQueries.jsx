import { useState } from "react";
import axios from "axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const fetchItems = async (pageNumber) => {
  const response = await axios.get(
    `http://localhost:3001/items?_limit=10&_page=${pageNumber}`,
  );
  return response.data;
};

export const PaginationQueries = () => {
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["items", page],
    queryFn: () => fetchItems(page),
    placeholderData: keepPreviousData,
  });

  if (isLoading) {
    return (
      <div className="container">
        <h3>Loading...</h3>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container">
        <h3>Something went wrong while fetching items.</h3>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h3>Pagination Example</h3>

      <ul className="posts">
        {data.map((item) => (
          <li key={item.id} className="post">
            <h4>{item.name}</h4>
            <p>{item.color}</p>
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={data.length < 10}
        >
          Next
        </button>

        {isFetching && <span> Loading...</span>}
      </div>
    </div>
  );
};
