import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  const [view, setView] = useState("home");

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar setView={setView} />
      <div className="container flex-grow-1 mt-4">
        {view === "home" && <Home />}
        {view === "login" && <LoginPage />}
        {view === "register" && <RegisterPage />}
      </div>
      <Footer />
    </div>
  );
};

export default App;
