import "./App.css";
import { Routes, Route } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import SuccessPage from "./pages/SuccessPage";
import HomeLayout from "./components/HomeLayout";
import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import ProtectedRoute from "./components/ProtectedRoute";
import PostDetailPage from "./pages/PostDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup-success" element={<SuccessPage />} />

      <Route path="/" element={<HomeLayout />}>
        <Route index element={<HomePage />} />
        <Route path="post/:id" element={<PostDetailPage />} />
        {/* <Route path="profile/:userId" element={<ProfilePage />} /> */}
      </Route>
      <Route element={<ProtectedRoute />}>
        {/* Any route nested inside here is now protected */}
        <Route path="/create-post" element={<CreatePostPage />} />
        {/* <Route path="/post/:id/edit" element={<EditPostPage />} /> */}
        {/* <Route path="/profile" element={<ProfilePage />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
