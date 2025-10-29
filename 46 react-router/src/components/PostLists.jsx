import Post from "./Post";
import WelcomeMessage from "./WelcomeMessage"
import { useLoaderData } from "react-router-dom";

const PostLists = () => {
  const postList = useLoaderData();

  if (postList.length === 0) {
    return <WelcomeMessage />;
  }

  return (
    <>
      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};

export const postLoader = () => {
  return fetch("https://dummyjson.com/posts")
  .then((res) => res.json())
  .then((data) => {
    return data.posts;
  })
}

export default PostLists;