import { Outlet } from "react-router";
import Header from "../components/header";
import Footer from "../components/footer";
import SportsList from "../components/sportsList";
import BottomBar from "../components/bottomBar";
import Auth from "../components/Auth";

const Layout = () => {

  return (
    <>
      <Header />
      <Auth />
      <div className="mainBody min-h-[calc(100vh-169px)] flex-1 overflowhidden flex">
        <div className="leftSidebar min-h-[calc(100vh-169px)] overflow-hidden w-[16.66666667%] max-xl:hidden shadow-[0_0_5px_0_rgba(152,152,152,1)]">
          <SportsList />
        </div>
        <div className="middlePart h-full xl:px-2.5 flex-1 lg:w-[83.33333333%%] w-full">
          <div className="h-full">
            <Outlet />
          </div>
          
        </div>
      </div>
      <BottomBar />
      <Footer />
    </>
  );
};

export default Layout;
