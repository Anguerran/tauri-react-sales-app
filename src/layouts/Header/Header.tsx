import { Outlet } from "react-router";

// import Navbar from "../NavBar/Navbar";
import Footer from "../Footer/Footer";

const Header = () => {
  return (
    <div className=" dark:bg-black-primary relative h-screen bg-gray-100 bg-linear-to-tr from-grey-100/20   ">
      {/* <div className=" backdrop-blur-[20px] px-5 z-50 fixed left-0 border-b border-b-gray-300 bg-white/50 right-0">
        <Navbar />
      </div> */}
      <div>
        <div className=" text-xs absolute bottom-1 right-2">Made By Jordan</div>
      </div>
      <div className=" max-w-310 h-full pt-8 px-5 mx-auto ">
        <Outlet />
      </div>
      <div>
        <div className="absolute  bottom-0 w-full">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Header;
