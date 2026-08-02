import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import FeaturedPage from "./Pages/FeaturedPage";
import Contact from "./Pages/Contact";
import Search from "./Pages/Search";
import Categories from "./Pages/Categories";
import Category from "./Pages/Category";
import BusinessDetails from "./Pages/BusinessDetails";
import Admin from "./Pages/Admin";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />
        <Route
  path="/featured"
  element={<FeaturedPage />}
/>

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/search"
          element={<Search />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        />

        <Route
          path="/category/:slug"
          element={<Category />}
        />

        <Route
          path="/business/:slug"
          element={<BusinessDetails />}
        />

        <Route
          path="/admin/*"
          element={<Admin />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;