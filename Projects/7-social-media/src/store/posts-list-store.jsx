import { useCallback } from "react";
import { createContext, useReducer } from "react";

const DEFAULT_CONTEXT = {
  postList: [],
  addPost: () => {},
  addInitialPost : () => {},
  deletePost: () => {}
};

export const PostList = createContext(DEFAULT_CONTEXT);

const postListReducer = (currentPostList, action) => {
  if(action.type === 'DELETE_POST') {
    currentPostList = currentPostList.filter(
      (post) => post.id !== action.payload.id
    );
  }
  else if(action.type === "ADD_POST"){
    currentPostList = [action.payload, ...currentPostList];
  }
  else if(action.type === 'ADD_INITIAL_POST'){
    currentPostList = [...action.payload.posts, ...currentPostList];
  }
  return currentPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    console.log(`${userId}, ${postTitle}, ${postBody}, ${reactions}, ${tags}`)
    dispatchPostList({
      type: 'ADD_POST',
      payload: {
        id:Date.now().toString(),
        userId:userId,
        title:postTitle,
        body:postBody,
        reactions:reactions, 
        tags:tags
      }
    });
  };

  const addInitialPost = (posts) => {
    dispatchPostList({
      type: 'ADD_INITIAL_POST',
      payload: {
        posts:posts
      }
    });
  };

  const deletePost = useCallback((postId) => {
    console.log(`Delete post called for: ${postId}`);

    dispatchPostList({
      type: 'DELETE_POST',
      payload: { id: postId },
    });
  }, [dispatchPostList]);

  return (
    <PostList.Provider value={{ postList, addPost, addInitialPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;