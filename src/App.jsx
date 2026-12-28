import StudioChatbot from "./components/StudioChatbot";
import Contact from "./pages/Contact";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects/:projectNumber"
          element={<ProjectDetails />}
        />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <StudioChatbot />
    </BrowserRouter>
  );
}

export default App;
