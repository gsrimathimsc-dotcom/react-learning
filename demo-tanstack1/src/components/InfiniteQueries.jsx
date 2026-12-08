import React from "react";
import axios from "axios";
import { useInfiniteQuery } from "@tanstack/react-query";

const PAGE_SIZE = 10;

const fetchItems = async ({ pageParam }) => {
  const response = await axios.get(
    `http://localhost:3001/items?_limit=${PAGE_SIZE}&_page=${pageParam}`,
  );
  return response.data;
};

export const InfiniteQueries = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["items"],
    queryFn: fetchItems,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      // If the last page came back with fewer items than PAGE_SIZE,
      // there are no more pages
      return lastPage.length < PAGE_SIZE ? undefined : allPages.length + 1;
    },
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
      <h3>Infinite Queries</h3>

      <ul className="posts">
        {data.pages.map((page, pageIndex) => (
          <React.Fragment key={pageIndex}>
            {page.map((item) => (
              <li key={item.id} className="post">
                <h4>
                  {item.id}. {item.name}
                </h4>
                <p>{item.color}</p>
              </li>
            ))}
          </React.Fragment>
        ))}
      </ul>

      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
      >
        {isFetchingNextPage
          ? "Loading more..."
          : hasNextPage
            ? "Load more"
            : "No more items"}
      </button>
    </div>
  );
};
