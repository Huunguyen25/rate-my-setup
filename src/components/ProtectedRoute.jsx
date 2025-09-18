import { useState, useEffect } from "react";
import { supabase } from "../client";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Check for an active session
    const fetchSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setSession(session);
      setLoading(false);
    };

    fetchSession();

    // 2. Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    // 3. Cleanup the listener when the component unmounts
    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    // You can show a loading spinner here if you want
    return null;
  }

  // If there is no active session, redirect the user to the login page
  if (!session) {
    return <Navigate to="/login" replace />;
  }

  // If there is an active session, render the child routes (your protected pages)
  return <Outlet />;
};

export default ProtectedRoute;
