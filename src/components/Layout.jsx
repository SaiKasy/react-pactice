import { Link } from "react-router-dom";

const Layout = () => {
  return (
    <div className="sticky top">
      <nav className="flex justify-around bg-blue-200 p-3">
        <Link to={"/"}>Personal Details</Link>
        <Link to={"/education"}>Education Details</Link>
      </nav>
    </div>
  );
};

export default Layout;
