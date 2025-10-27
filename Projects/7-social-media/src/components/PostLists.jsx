import { useContext, useEffect, useState } from "react";
import { PostList } from "../store/posts-list-store";
import Post from "./Post";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostLists = () => {
  const { postList, addInitialPost } = useContext(PostList);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    setFetching(true);

    const controller = new AbortController();
    const signal = controller.signal;

    fetch("https://dummyjson.com/posts", {signal})
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch posts");
        return res.json();
      })
      .then((data) => {
        addInitialPost(data.posts); 
        setFetching(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err.message);
      });

    return () => {
      console.log("Cleaning up useEffect");
      controller.abort();
    }

  }, [])
  
  return (
    <>
      {
        fetching && <LoadingSpinner></LoadingSpinner>
      }
      {
        !fetching && postList.length === 0 && <WelcomeMessage />    
      }

      {
      !fetching && postList.map((post, index) => (
        <Post key={`post-${post.id}`} post={post} />
      ))}


    </>
  );
};

export default PostLists;