import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import WhiteNights from "./pages/books/WhiteNights";
import GirlInTheGlassCase from "./pages/books/GirlInTheGlassCase";
import Almond from "./pages/books/Almond";
import GoodGirlsGuideToMurder from "./pages/books/GoodGirlsGuideToMurder";
import GodOfFury from "./pages/books/GodOfFury";
import ShatterMe from "./pages/books/ShatterMe";

import FyodorDostoevsky from "./pages/authors/FyodorDostoevsky";
import DevashishSardana from "./pages/authors/DevashishSardana";
import SohnWonPyung from "./pages/authors/SohnWonPyung";
import HollyJackson from "./pages/authors/HollyJackson";
import RinaKent from "./pages/authors/RinaKent";
import TaherehMafi from "./pages/authors/TaherehMafi";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/books" element={<Books />} />
        <Route path="/books/white-nights" element={<WhiteNights />} />
        <Route path="/books/the-girl-in-the-glass-case" element={<GirlInTheGlassCase />} />
        <Route path="/books/almond" element={<Almond />} />
        <Route path="/books/good-girls-guide-to-murder" element={<GoodGirlsGuideToMurder />} />
        <Route path="/books/god-of-fury" element={<GodOfFury />} />
        <Route path="/books/shatter-me" element={<ShatterMe />} />

        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/fyodor-dostoevsky" element={<FyodorDostoevsky />} />
        <Route path="/authors/devashish-sardana" element={<DevashishSardana />} />
        <Route path="/authors/sohn-won-pyung" element={<SohnWonPyung />} />
        <Route path="/authors/holly-jackson" element={<HollyJackson />} />
        <Route path="/authors/rina-kent" element={<RinaKent />} />
        <Route path="/authors/tahereh-mafi" element={<TaherehMafi />} />

        <Route path="/about" element={<About />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;