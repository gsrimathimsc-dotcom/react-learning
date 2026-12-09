import React from "react";
import axios from "axios";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";

const PAGE_SIZE = 10;

const MIN_LOADING_MS = 800;

const fetchItems = async ({ pageParam }) => {
  const [response] = await Promise.all([
    axios.get(
      `http://localhost:3001/items?_limit=${PAGE_SIZE}&_page=${pageParam}`,
    ),
    new Promise((resolve) => setTimeout(resolve, MIN_LOADING_MS)),
  ]);
  return response.data;
};

const InfiniteQueryScroll = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["items-scroll"],
    queryFn: fetchItems,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < PAGE_SIZE ? undefined : allPages.length + 1,
  });

  const { ref } = useInView({
    onChange: (inView) => {
      if (inView && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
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
      <h3>Infinite Query Scroll</h3>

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

      <div ref={ref} style={{ minHeight: 40 }}>
        {isFetchingNextPage ? <h4>Loading...</h4> : <h4>No more data</h4>}
      </div>
    </div>
  );
};

export default InfiniteQueryScroll;
