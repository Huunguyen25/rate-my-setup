import { Link } from "react-router-dom";
import { supabase } from "../client";
import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";

import Pagination from "../components/Pagination";

import "./HomePage.css";

const POSTS_PER_PAGE = 10;

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);

      const startIndex = (page - 1) * POSTS_PER_PAGE;
      const endIndex = startIndex + POSTS_PER_PAGE - 1;

      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false })
        .range(startIndex, endIndex);

      if (error) {
        console.error("Error fetching posts:", error);
      } else {
        setPosts(data);
      }
      setLoading(false);
    };
    const fetchCount = async () => {
      const { count, error } = await supabase
        .from("posts")
        .select("*", { count: "exact", head: true });

      if (error) {
        console.error("Error fetching post count:", error);
      } else {
        setTotalPages(Math.ceil(count / POSTS_PER_PAGE));
      }
    };

    fetchPosts();
    fetchCount();
  }, [page]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  return (
    <div className="home-page">
      <div className="home-page-inner">
        <div className="starter-container">
          <div className="home-name-container">
            <p className="name-home-1">RATEMY</p>
            <p className="name-home-2">SETUP</p>
          </div>
          <div className="create-btn-container">
            <Link to="/create-post">MAKE A POST</Link>
          </div>
        </div>
        {/* (<) 1 2 3 4 ... 100 (>) */}
        <div className="page-selector">
          <div className="page-selector-container">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </div>

        <div className="post-container">
          {loading ? (
            <p>Loading posts...</p>
          ) : posts.length > 0 ? (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          ) : (
            <p>No posts yet. Be the first!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
