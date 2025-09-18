import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./PostCard.css";
const PostCard = ({ post }) => {
  const mediaItems = Array.isArray(post.media_urls) ? post.media_urls : [];
  const isVideo = (url) => {
    const videoExtensions = [".mp4", ".webm", ".ogg"];
    return videoExtensions.some((ext) => url.toLowerCase().endsWith(ext));
  };
  return (
    <Link to={`/post/${post.id}`} className="post-card">
      {mediaItems.length > 0 && (
        <div className="media-carousel-container">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ type: "progressbar" }}
          >
            {mediaItems.map((url, index) => (
              <SwiperSlide key={index}>
                {isVideo(url) ? (
                  <video src={url} controls muted playsInline />
                ) : (
                  <img src={url} alt={`Post media ${index + 1}`} />
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* Info Section */}
      <div className="post-card-info">
        <h3>{post.title}</h3>
        <div className="post-card-footer">
          {/* We can add author username and upvote count here later */}
          <span>{new Date(post.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
