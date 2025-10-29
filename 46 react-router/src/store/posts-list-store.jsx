import { createContext, useReducer, useCallback, useState, useEffect } from "react";

const DEFAULT_CONTEXT = {
  postList: [],
  addPost: () => {},
  deletePost: () => {},
};

export const PostList = createContext(DEFAULT_CONTEXT);

const postListReducer = (currentPostList, action) => {
  switch (action.type) {
    case "DELETE_POST":
      return currentPostList.filter((post) => post.id !== action.payload.id);

    case "ADD_POST":
      return [action.payload, ...currentPostList];

    case "ADD_INITIAL_POST":
      return [...action.payload.posts, ...currentPostList];

    default:
      return currentPostList;
  }
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const addPost = (post) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: post,
    });
  };

  const addInitialPost = (posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POST",
      payload: { posts },
    });
  };

  const deletePost = useCallback(
    (postId) => {
      console.log(`🗑️ Delete post called for: ${postId}`);
      dispatchPostList({
        type: "DELETE_POST",
        payload: { id: postId },
      });
    },
    [dispatchPostList]
  );

  return (
    <PostList.Provider
      value={{
        postList,
        addPost,
        addInitialPost,
        deletePost,
      }}
    >
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;
