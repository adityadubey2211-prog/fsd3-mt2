import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/report" element={<ReportItem />} />
        <Route path="/browse" element={<BrowseItems />} />
        <Route path="/items/:id" element={<ItemDetails />} />
      </Routes>
      <footer>
        Aditya Dubey | Roll No: 2500320100081
      </footer>
    </>
  );
}

export default App;
