import { MdDelete } from "react-icons/md";
import { PostList } from "../store/posts-list-store";
import { useContext } from "react";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  return (
    <div className="card post-card position-relative" style={{ width: "30rem" }}>
      <div className="card-body">
        <h5 className="card-title d-flex justify-content-between align-items-start">
          {post.title}
          <MdDelete
            className="text-danger ms-2"
            role="button"
            onClick={() => deletePost(post.id)}
            style={{ cursor: "pointer" }}
          />
        </h5>

        <p className="card-text">{post.body}</p>

        {/* Render tags if they exist */}
        {post.tags?.map((tag, idx) => (
          <span key={idx} className="badge text-bg-primary me-1 hashtag">
            {tag}
          </span>
        ))}

        <div className="alert alert-success mt-3" role="alert">
          👍 {post.reactions?.likes ?? 0} likes | 👎 {post.reactions?.dislikes ?? 0} dislikes
        </div>
      </div>
    </div>
  );
};

export default Post;
