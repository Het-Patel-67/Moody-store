import './App.css';
import { Routes, Route } from "react-router-dom";
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Homepage } from './pages/Homepage';
import ScrollToTop from './components/Scrolltop';
import Curlon from './pages/Curlon';
import Godrej from './pages/Godrej';
import Shoppingbag from './pages/Shoppingbag';
import Orders from './pages/Orders';
import Handm from './pages/Handm';
import Prestige from './pages/Prestige';
import Aboutus from './pages/Aboutus';
import Contactus from './pages/Contactus';
import News from './pages/News';
import Basket from './pages/Basket';
import Box from './pages/Box';
import Chair from './pages/Chair';
import Cup from './pages/Cup';
import Glassbox from './pages/Glassbox';
import Jute from './pages/Jute';
import Plates from './pages/Plates';
import Towel from './pages/Towel';
import Tray from './pages/Tray';
import Vase from './pages/Vase';
import Pages from './pages/Pages';
import Store from './pages/Store';
function App() {

  return (
    <>
      <Header />
      <ScrollToTop />
      <main>

        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/Curlon' element={<Curlon name={"Curlon Beds & Curtains"} price={30} art="S1234" image={"/duck-cotton-printed-curtains-pack-of-2-and-100percent-cotton-trance-home-linen-13.webp"} />} />
          <Route path='/Shoppingbag' element={<Shoppingbag />} />
          <Route path='/Orders' element={<Orders />} />
          <Route path='/Godrej' element={<Godrej name={"Godrej Refrigerators"} price={30} art="E1234" image={"/ref2.png"} />} />
          <Route path='/Handm' element={<Handm name={"Duvet Cover Set"} price={30} art='X8754' image={"/Rectangle 83.png"} />} />
          <Route path='/Prestige' element={<Prestige name={"Pressure Cooker"} price={30} art='Y4673' image={'/prestige6.jpg'} />} />
          <Route path='/Basket' element={<Basket name={"Metal Wire Basket"} price={30} art='G5647' image={"/Rectangle 12.png"} />} />
          <Route path="/Box" element={<Box name={"Bamboo Box"} price={30} art='E5647' image={"/Rectangle 33.png"} />} />
          <Route path="/Chair" element={<Chair name={"Vintage Chair"} price={30} art='E5644' image={"/image 3.png"} />} />
           <Route path="/Cup" element={<Cup name={"Ceramic Cup"} price={30} art='E5844' image={"/Rectangle 30.png"} />} />
            <Route path="/Glassbox" element={<Glassbox name={"Glassware items"} price={30} art='E5844' image={"/Rectangle 10.png"} />} />
            <Route path="/Jute" element={<Jute name={"Round Jute Placement"} price={30} art='Y5844' image={"/Rectangle 11.png"} />} />
            <Route path='/Plates' element={<Plates name="Ceramic Plates" price={30} art='R7548' image={"/Rectangle 8.png"}/>} />
            <Route path='/Towel' element={<Towel name="Linen Beach Towel" price={30} art='R7848' image={"/Rectangle 6 (1).png"}/>} />
            <Route path='/Tray' element={<Tray name="Tray" price={30} art='T7848' image={"/tray.jpg"}/>} />
            <Route path='/Vase' element={<Vase name="Decorative Vase" price={30} art='T7948' image={"/image 4.png"}/>} />
          <Route path='/Aboutus' element={<Aboutus />} />
          <Route path='/Contactus' element={<Contactus />} />
          <Route path='/News' element={<News />} />
          <Route path='/Pages' element={<Pages />} />
          <Route path='/Store' element={<Store />} />
        </Routes>
      </main>
      < Footer />
    </>
  )
}

export default App;
