import { BrowserRouter, Route, Routes } from "react-router-dom";

import Main from "./pages/Main";
import Read from "./pages/Read";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Main />} />

        <Route path="/read" element={<Read />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;