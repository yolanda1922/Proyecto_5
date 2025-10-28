import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home/home"
import About from "./pages/Home/About/about"
import Contact from "./pages/contacts/contacts"
import Productlist from "./pages/products/Products"
import Layout from "./Components/Layout/Layout"

const Router = () => {
  return (
    <>
      <BrowserRouter> 
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/sobre-nosotros" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/productos" element={<Productlist />} />
          <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
        </Route>

      </Routes>
      </BrowserRouter>
    </>
  )
}

export default Router
