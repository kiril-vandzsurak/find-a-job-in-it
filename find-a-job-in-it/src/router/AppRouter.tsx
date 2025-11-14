import { BrowserRouter, Routes, Route } from "react-router-dom";
import  Home  from "../pages/Home/Home";
import  Favourites  from "../pages/Favourites/Favourites";
import  Layout  from "../components/LayoutOfPage/LayoutOfPage";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favourites />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};
