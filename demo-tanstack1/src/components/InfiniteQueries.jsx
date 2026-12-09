import { useQueries } from "@tanstack/react-query";
import axios from "axios";

const fetchPostById = async (id) => {
  const response = await axios.get(`http://localhost:3001/posts/${id}`);
  return response.data;
};

const MultiplePosts = ({ postIds }) => {
  // One query per id, all run in parallel; results come back in the same order.
  const postQueries = useQueries({
    queries: postIds.map((id) => ({
      queryKey: ["posts", id],
      queryFn: () => fetchPostById(id),
    })),
  });

  return (
    <div className="posts">
      {postQueries.map((query, index) => {
        if (query.isLoading) {
          return <h4 key={postIds[index]}>Loading post {postIds[index]}...</h4>;
        }

        if (query.isError) {
          return (
            <div key={postIds[index]} className="post">
              <h4>Failed to load post {postIds[index]}</h4>
              <p>{query.error.message}</p>
            </div>
          );
        }

        return (
          <div key={query.data.id} className="post">
            <h4>
              {query.data.id}. {query.data.title}
            </h4>
            <p>{query.data.body}</p>
          </div>
        );
      })}
    </div>
  );
};

export const InfiniteQueries = () => {
  const postIds = [1, 5, 6, 8];

  return (
    <div className="container">
      <h3>useQueries Demo</h3>
      <MultiplePosts postIds={postIds} />
    </div>
  );
};
