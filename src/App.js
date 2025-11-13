import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ResumeProvider } from './context/ResumeContext';
import ResumeFormPage from "./pages/ResumeFormPage";
import ResumePreviewPage from "./pages/ResumePreviewPage";

export default function App() {
  return (
    
    <ResumeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ResumeFormPage />} />
          <Route path="/preview" element={<ResumePreviewPage />} />
        </Routes>
      </BrowserRouter>
    </ResumeProvider>
  );
}
