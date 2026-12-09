import Contact from "./components/Contact/Contact";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Menu from "./Pages/Menu";
import { Route, Routes } from "react-router-dom";
import { Box } from "@mui/material";

function App() {
  return (
    <>
      <Box
        sx={{
          backgroundColor: "#f5ebdd",
          minHeight: "100vh",
          width: "100vw",
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact-us" element={<Contact />} />
        </Routes>
      </Box>
    </>
  );
}

export default App;