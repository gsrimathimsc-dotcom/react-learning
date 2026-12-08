import { useState } from "react";
import axios from "axios";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

const PAGE_SIZE = 10;

const fetchItems = async (pageNumber) => {
  const response = await axios.get(
    `http://localhost:3001/items?_limit=${PAGE_SIZE}&_page=${pageNumber}`,
  );

  
  const totalCount = Number(response.headers["x-total-count"]) || 0;

  return {
    items: response.data,
    totalPages: Math.ceil(totalCount / PAGE_SIZE),
  };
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

  const { items, totalPages } = data;

  return (
    <div className="container">
      <h3>Pagination Example</h3>

      <ul className="posts">
        {items.map((item) => (
          <li key={item.id} className="post">
            <h4>
              {item.id}. {item.name}
            </h4>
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

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(
          (pageNumber) => (
            <button
              key={pageNumber}
              className={
                pageNumber === page
                  ? "btn-pagination active"
                  : "btn-pagination"
              }
              onClick={() => setPage(pageNumber)}
              disabled={pageNumber === page}
            >
              {pageNumber}
            </button>
          ),
        )}

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>

        {isFetching && <span> Loading...</span>}
      </div>
    </div>
  );
};