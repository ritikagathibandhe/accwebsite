import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Gallery from "./components/Gallery/Gallery";
import VGallery from "./components/VGallery/VGallery";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer"
import { BrowserRouter, Route, Routes } from "react-router-dom";



function App() {
  return (
    <div className="App">
      <Header/>  
      {/* Routes started */}
        <Routes>

        <Route path='/' element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/gallery" element={<Gallery/>}/>
        <Route path="/vgallery" element={<VGallery/>}/>

  
      </Routes>
      {/* Routes ended */}
      <Footer/>  
       
    </div>
  );
}

export default App;
