import { Routes, Route } from "react-router";
import NavBar from "./navbar";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Network from "./pages/Network";
import Thoughts from "./pages/Thoughts";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/network" element={<Network />} />
        <Route path="/thoughts" element={<Thoughts />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </>
  );
};

export default App;