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
      <SportsList />
      <div className="xl:mt-[134px] mt-1.5 xl:ml-[238px] md:px-2.5 px-1">
        <Outlet />
      </div>
      <BottomBar />
      <Footer />
    </>
  );
};

export default Layout;
