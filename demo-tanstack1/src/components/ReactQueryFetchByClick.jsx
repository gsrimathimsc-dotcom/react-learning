import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchPosts = async () => {
  const response = await axios.get("http://localhost:3001/posts");
  return response.data;
};

export const ReactQueryFetchByClick = () => {
  const { data, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["posts", "by-click"],
    queryFn: fetchPosts,
    enabled: false,
    gcTime: 0,
  });

  return (
    <div className="container">
      <h3>ReactQueryFetchByClick</h3>

      <button onClick={() => refetch()} disabled={isFetching}>
        {isFetching ? "Loading..." : "Load Data"}
      </button>

      {isError && (
        <div>
          <h3>Something went wrong while fetching posts.</h3>
          <p>{error.message}</p>
        </div>
      )}

      {data && (
        <ul className="posts">
          {data.map((post) => (
            <li key={post.id} className="post">
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
