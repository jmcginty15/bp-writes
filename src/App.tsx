import { BrowserRouter, Route, Routes } from "react-router-dom";
import { BookPage } from "./pages/BookPage";
import { HomePage } from "./pages/HomePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:bookId" element={<BookPage />} />
      </Routes>
    </BrowserRouter>
  );
}
