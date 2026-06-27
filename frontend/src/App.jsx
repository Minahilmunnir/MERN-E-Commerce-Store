import { Outlet } from "react-router-dom";
import Navigation from "./pages/Auth/Navigation";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        toastStyle={{
          background: "#16161f",
          color: "#f0f0f5",
          border: "1px solid #2a2a3a",
          borderRadius: "12px",
        }}
      />
      <Navigation />
      <main className="pt-14 md:pt-0">
        <Outlet />
      </main>
    </>
  );
};

export default App;
