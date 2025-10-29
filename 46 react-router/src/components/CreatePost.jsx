import { Form } from "react-router-dom";
import { redirect } from "react-router-dom";
import { useContext } from "react";
import { PostList  } from "../store/posts-list-store";

const CreatePost = () => {

  const { addPost } = useContext(PostList);

  return (
    <Form className="create-post" method="POST">
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">User ID</label>
        <input
          type="number"
          className="form-control"
          id="userId"
          name="userId"
          placeholder="Enter your user ID"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">Post Title</label>
        <input
          type="text"
          className="form-control"
          id="title"
          name="title"
          placeholder="How are you feeling today?"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">Post Content</label>
        <textarea
          rows="4"
          className="form-control"
          id="body"
          name="body"
          placeholder="Tell us more about it..."
        />
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">Number of Reactions</label>
        <input
          type="number"
          className="form-control"
          id="reactions"
          name="reactions"
          placeholder="How many people reacted?"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="tags" className="form-label">Hashtags</label>
        <input
          type="text"
          className="form-control"
          id="tags"
          name="tags"
          placeholder="Enter hashtags separated by commas"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </Form>
  );
};

export const createPostAction = async (data) => {
  const formData = await data.request.formData();
  const postData = Object.fromEntries(formData);

  postData.userId = Number(postData.userId);
  postData.reactions = Number(postData.reactions);
  postData.tags = postData.tags.split(",").map(tag => tag.trim());

  fetch("https://dummyjson.com/posts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData)
  })
    .then((res) => res.json())
    .then((post) => {
      addPost(post);
    }); 

  return redirect('/');
}

export default CreatePost;
