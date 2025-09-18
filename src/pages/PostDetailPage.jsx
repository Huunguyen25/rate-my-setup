import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../client";
import DOMPurify from "dompurify";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { AiOutlineLike } from "react-icons/ai";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./PostDetailPage.css";

const PostDetailPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  const [upvoteCount, setUpvoteCount] = useState(0);
  const [hasUpvoted, setHasUpvoted] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [isVoting, setIsVoting] = useState(false);
  const handleUpvoteToggle = async () => {
    if (!currentUser) {
      alert("You must be logged in to upvote!");
      return;
    }
    if (isVoting) return;
    setIsVoting(true);
    if (hasUpvoted) {
      const { error } = await supabase
        .from("upvotes")
        .delete()
        .eq("post_id", post.id)
        .eq("user_id", currentUser.id);

      if (!error) {
        setUpvoteCount((prevCount) => prevCount - 1);
        setHasUpvoted(false);
      }
    } else {
      const { error } = await supabase
        .from("upvotes")
        .insert({ post_id: post.id, user_id: currentUser.id });

      if (!error) {
        setUpvoteCount((prevCount) => prevCount + 1);
        setHasUpvoted(true);
      }
    }
    setIsVoting(false);
  };

  useEffect(() => {
    const fetchAllPostData = async () => {
      // --- THIS IS THE FIX ---
      // 1. Reset ALL relevant states to their initial values immediately.
      setPageLoading(true);
      setPost(null);
      setUpvoteCount(0);
      setHasUpvoted(false);

      // 2. Fetch the current user
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setCurrentUser(user);

      // 3. Fetch all data from the database in parallel
      const postPromise = supabase
        .from("posts")
        .select(`*, profiles(username)`)
        .eq("id", id)
        .single();

      const countPromise = supabase
        .from("upvotes")
        .select("*", { count: "exact", head: true })
        .eq("post_id", id);

      const userVotePromise = user
        ? supabase
            .from("upvotes")
            .select("id")
            .eq("post_id", id)
            .eq("user_id", user.id)
            .maybeSingle()
        : Promise.resolve({ data: null });

      // 4. Wait for all database calls to finish
      const [
        { data: postData, error: postError },
        { count, error: countError },
        { data: upvoteData },
      ] = await Promise.all([postPromise, countPromise, userVotePromise]);

      // 5. Now that we have all the fresh data, update the state
      if (postError) {
        console.error("Error fetching post:", postError);
      } else {
        setPost(postData);
      }

      if (countError) {
        console.error("Error fetching upvote count:", countError);
      } else {
        setUpvoteCount(count || 0);
      }

      setHasUpvoted(!!upvoteData); // Sets to true if upvoteData is not null, otherwise false

      setPageLoading(false);
    };

    fetchAllPostData();
  }, [id]); // This dependency array is crucial

  if (pageLoading) {
    return <p>Loading post...</p>;
  }

  if (!post) {
    return <p>Post not found!</p>;
  }

  const sanitizedContent = DOMPurify.sanitize(post.content);
  const isVideo = (url) => {
    const videoExtensions = [".mp4", ".webm", ".ogg"];
    return videoExtensions.some((ext) => url.toLowerCase().endsWith(ext));
  };
  return (
    <div className="post-detail-page">
      <div className="post-detail-container">
        <h1 className="post-title-text">
          {post.title.charAt(0).toUpperCase() + post.title.slice(1)}
        </h1>
        <div className="rounded-post-container">
          <div className="op-info">
            <p className="author-info op-info-text">
              {post.profiles.username.charAt(0).toUpperCase() +
                post.profiles.username.slice(1)}
            </p>
            <p className="op-post-date op-info-text">
              {new Date(post.created_at)
                .toLocaleString("en-US", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                })
                .replace(",", "")
                .replace(/\//g, "-")}
            </p>
          </div>
          <div className="post-interactions">
            <button
              onClick={handleUpvoteToggle}
              disabled={isVoting}
              className={`upvote-button ${hasUpvoted ? "upvoted" : ""}`}
            >
              <AiOutlineLike /> {upvoteCount > 0 ? upvoteCount : ""}
            </button>
          </div>
          {post.media_urls && post.media_urls.length > 0 && (
            <div className="media-carousel-container">
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{ type: "progressbar" }}
              >
                {post.media_urls.map((url, index) => (
                  <SwiperSlide key={index}>
                    {isVideo(url) ? (
                      <video
                        className="post-media-video"
                        src={url}
                        controls
                        playsInline
                      />
                    ) : (
                      <img
                        className="post-media-img"
                        src={url}
                        alt={`Post media ${index + 1}`}
                      />
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />
        </div>
        <div className="post-comments">
          <h2>Comments</h2>
          {/* The comment section and reply form will go here */}
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage;
