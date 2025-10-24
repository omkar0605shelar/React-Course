import { createContext, useReducer } from "react"

const DEFAULT_CONTEXT = {
  postList:[],
  addPost:() => {},
  deletePost : () => {}
}

export const PostList = createContext(DEFAULT_CONTEXT);

const postListReducer = (currentPostList, action) => {
  if(action.type === ''){

  }

  return currentPostList;
}

const PostListProvider = ({children}) => {
  const addPost=() => {

  }

  const deletePost = () => {

  }

  const [postList, dispatchPostList] = useReducer(postListReducer, {postList:[], addPost, deletePost});

  return (
    <PostList.Provider value={{
      postList:postList,
      addPost: addPost,
      deletePost : deletePost
    }}>
      {children}
    </PostList.Provider>
  )
}

export default PostListProvider;