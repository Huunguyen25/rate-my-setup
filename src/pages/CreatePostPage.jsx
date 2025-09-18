import { useState } from "react";
import { supabase } from "../client";
import { useNavigate } from "react-router-dom";
import RichTextEditor from "../components/RichTextEditor";
import MediaUploader from "../components/MediaUploader";
import "./CreatePostPage.css";

const CreatePostPage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mediaUrls, setMediaUrls] = useState([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleCreatePost = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { error } = await supabase.from("posts").insert({
        title: title,
        content: content,
        media_urls: mediaUrls,
        user_id: user.id,
      });

      if (error) throw error;

      setMessage("Post created successfully!");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setMessage(`Error: ${error.message}`);
      console.error("Error creating post:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleCancel = () => {
    setLoading(true);
    setTitle("");
    setContent("");
    setMediaUrls([]);
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="create-post-page">
      <div className="create-post-inner">
        <h2>Create a New Post</h2>
        <div className="create-post-form-container">
          <form className="create-form" onSubmit={handleCreatePost}>
            <div className="create-page-title-container">
              <label className="title-label create-page-label" htmlFor="title">
                TITLE
              </label>
              <input className="title-input-el"
                
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter a title"
                required
              />
            </div>
            <MediaUploader onUpload={(urls) => setMediaUrls(urls)} />
            <div className="create-page-content-container">
              <label className="content-label create-page-label">CONTENT</label>
              <RichTextEditor content={content} setContent={setContent} />
            </div>
            <div className="btn-container">
              <button
                className="create-form-submit post-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "..." : "POST"}
              </button>
              <button
                className="create-form-cancel post-btn"
                type="submit"
                disabled={loading}
                onClick={handleCancel}
              >
                CANCEL
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePostPage;
