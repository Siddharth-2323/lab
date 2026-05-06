import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Add from "./Add";
import Search from "./Search";
import Update from "./Update";

function App() {
  return (
    <BrowserRouter>
      <h1>Employee Management</h1>

      <nav>
        <Link to="/">Home</Link> |
        <Link to="/add">Add</Link> |
        <Link to="/search">Search</Link> |
        <Link to="/update">Update</Link> |
      </nav>

      <Routes>
        <Route path="/" element={<h2>Welcome!</h2>} />
        <Route path="/add" element={<Add />} />
        <Route path="/search" element={<Search />} />
        <Route path="/update" element={<Update />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;