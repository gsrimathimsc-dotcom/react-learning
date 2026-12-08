import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchPosts = async () => {
  const response = await axios.get("http://localhost:3001/posts");
  return response.data;
};

export const ReactQueryFetch = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    refetchInterval:1000,
    refetchIntervalInBackground:true,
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
        <h3>Something went wrong while fetching posts.</h3>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h3>ReactQueryFetch</h3>
      <ul className="posts">
        {data.map((post) => (
          <li key={post.id} className="post">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};
