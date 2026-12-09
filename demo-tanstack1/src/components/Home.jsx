import React, { useState } from "react";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const API_URL = "http://localhost:3001/posts";

const fetchPosts = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

const createPost = async (post) => {
  const { data } = await axios.post(API_URL, post);
  return data;
};

const updatePost = async ({ id, ...post }) => {
  const { data } = await axios.put(`${API_URL}/${id}`, { id, ...post });
  return data;
};

const deletePost = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
};

export const Home = () => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);

  const {
    data: posts,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const resetForm = () => {
    setTitle("");
    setBody("");
    setEditingId(null);
  };

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["posts"] });
    resetForm();
  };

  const createMutation = useMutation({ mutationFn: createPost, onSuccess });
  const updateMutation = useMutation({ mutationFn: updatePost, onSuccess });
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    if (editingId !== null) {
      updateMutation.mutate({ id: editingId, title, body });
    } else {
      createMutation.mutate({ title, body });
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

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
      </div>
    );
  }

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="container">
      <h2>CREATE READ UPDATE DELETE</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : editingId !== null ? "Update" : "Add Post"}
        </button>
        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {(createMutation.isError ||
        updateMutation.isError ||
        deleteMutation.isError) && <p>Something went wrong. Please try again.</p>}

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
            <button onClick={() => handleEdit(post)}>Edit</button>
            <button
              onClick={() => deleteMutation.mutate(post.id)}
              disabled={
                deleteMutation.isPending && deleteMutation.variables === post.id
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
