import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";

const fetchPostById = async (postId) => {
  const response = await axios.get(`http://localhost:3001/posts/${postId}`);
  return response.data;
};

export const ReactQueryById = () => {
  const { postId } = useParams();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts", postId],
    queryFn: () => fetchPostById(postId),
    refetchInterval: 1000,
    refetchIntervalInBackground: true,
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
      <h3>ReactQueryById</h3>
      <div className="post">
        <h4>{data.title}</h4>
        <p>{data.body}</p>
      </div>
    </div>
  );
};
