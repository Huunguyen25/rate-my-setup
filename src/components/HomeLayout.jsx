import { Outlet } from "react-router-dom";
import TopNav from "./TopNav";

const HomeLayout = () => {
  return (
    <div>
      <TopNav />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default HomeLayout;
