import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/contact";
import About from "./pages/about";
import Form from "./pages/FormPage";
import Navbar from "./pages/navbar";
import "./App.css";

function App() {


  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/contact" element={<Contact />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/FormPage" element={<Form />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;