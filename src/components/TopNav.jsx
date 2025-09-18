import { useState, useEffect, useRef } from "react";
import { supabase } from "../client";
import { Link, useNavigate } from "react-router-dom";
import "./TopNav.css"; // We'll create this file for styling

const TopNav = () => {
  const [profile, setProfile] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  useEffect(() => {
    const fetchUserProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        // If a user is logged in, fetch their profile from your 'profiles' table
        const { data: profileData, error } = await supabase
          .from("profiles")
          .select("username")
          .eq("id", user.id)
          .maybeSingle();

        if (error) {
          console.error("Error fetching profile:", error);
          setProfile(user);
        } else if (profileData) {
          setProfile({ ...user, username: profileData.username });
        } else {
          setProfile(null);
        }
      }
    };
    fetchUserProfile();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        fetchUserProfile();
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Handle clicks outside of the dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);
  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsDropdownOpen(false);
    navigate("/");
  };

  return (
    <nav className="top-nav">
      <div className="top-nav-inner">
        <div className="top-nav-left">
          <Link to="/" className="project-name">
            <p className="name-1">RATEMY</p>
            <p className="name-2">SETUP</p>
          </Link>
        </div>
        <div className="custom-menu-bar">
          <div className="search-bar-container">
            {/* idk whether to chose input or textarea for fuzzy search to find a post */}
          </div>
        </div>
        <div className="top-nav-right">
          {profile ? (
            <div className="profile-section" ref={dropdownRef}>
              <button
                className="profile-button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                {/* Check for profile.username first */}
                {profile.username?.toUpperCase() || profile.email}
              </button>

              {isDropdownOpen && (
                <div className="dropdown-menu">
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login">LOGIN</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
