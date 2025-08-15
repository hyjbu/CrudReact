import Header from "./Header/header.js";
import Sidebar from "./Sidebar/sidebar";

function DefaultLayout({ children }) {
  return (
    <div>
      <Header />
      <div style={{ display: "flex", alignItems: "center" }}>
        <Sidebar />
        <div className="contentlayout">{children}</div>
      </div>
    </div>
  );
}

export default DefaultLayout;
