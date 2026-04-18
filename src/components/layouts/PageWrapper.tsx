import Sidebar from "./SideBar";
import Topbar from "./Topbar";

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="wrapper">
      <Sidebar />
      <div className="main-panel">
        <Topbar />
        <div className="container">
          <div className="page-inner">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default PageWrapper;
