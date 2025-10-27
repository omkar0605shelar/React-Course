import { useRef, useContext } from "react";
import { PostList } from "../store/posts-list-store";

const CreatePost = () => {

  const userIdElement = useRef('');
  const postTitleElement = useRef('');
  const postBodyElement = useRef('');
  const reactionsElement = useRef('');
  const tagsElement = useRef('');

  const {addPost} = useContext(PostList)

  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const postTitle = postTitleElement.current.value;
    const postBody = postBodyElement.current.value;
    const reactions = reactionsElement.current.value;
    const tags = tagsElement.current.value.split(',');

    userIdElement.current.value='';
    postTitleElement.current.value='';
    postBodyElement.current.value='';
    reactionsElement.current.value='';
    tagsElement.current.value='';

    addPost(userId, postTitle, postBody, reactions, tags);
  }

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">UserId</label>
        <input 
        type="text" 
        className="form-control" 
        id="userId" 
        ref={userIdElement }
        aria-describedby="emailHelp"
        placeholder="Your userId"
        ></input>
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">Post title</label>
        <input 
        type="text" 
        className="form-control" 
        id="title" 
        ref={postTitleElement }
        aria-describedby="emailHelp"
        placeholder="How are you feeling today?"
        ></input>
      </div>

      <div className="mb-3">
        <label htmlFor="body" className="form-label">Post Content</label>
        <textarea
        type="text" 
        rows="4"
        className="form-control" 
        id="body" 
        ref={postBodyElement }
        aria-describedby="emailHelp"
        placeholder="Tell us more about it"
        ></ textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">No of reactions</label>
        <input 
        type="text" 
        className="form-control" 
        id="reactions"
        ref={reactionsElement } 
        aria-describedby="emailHelp"
        placeholder="How many people reacted to this?"
        ></input>
      </div>

      <div className="mb-3">
        <label htmlFor="tags" className="form-label">Enter your hashtags</label>
        <input 
        type="text" 
        className="form-control" 
        id="tags" 
        ref={tagsElement }
        aria-describedby="emailHelp"
        placeholder="Please Enter your hashtags here"
        ></input>
      </div>
      
      <button type="submit" className="btn btn-primary">Post</button>
    </form>
  ); 
}

export default CreatePost;