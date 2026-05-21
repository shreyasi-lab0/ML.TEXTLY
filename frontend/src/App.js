import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Landing from "@/pages/Landing";

const TOAST_OPTIONS = {
  style: {
    background: "rgba(18,18,21,0.95)",
    border: "1px solid rgba(255,184,0,0.25)",
    color: "#F8F9FA",
  },
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </BrowserRouter>
      <Toaster theme="dark" position="bottom-right" toastOptions={TOAST_OPTIONS} />
    </div>
  );
}

export default App;
