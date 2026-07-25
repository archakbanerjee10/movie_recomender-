import "../src/css/App.css"
import Home from "./pages/Home.jsx";
import {Routes,Route} from "react-router-dom";
import Faviourites from "./pages/faviourites.jsx";
import Navbar from "./components/navbar.jsx";
import {MovieProvider} from "./context/Movie_context.jsx";

function App() {

  return (
      <div>
          <MovieProvider>
              <Navbar/>
              <main className="main-content">

                  <Routes>
                      <Route path="/home" element={<Home/>} />
                      <Route path="/faviourites" element={<Faviourites/>}/>
                  </Routes>
              </main>

          </MovieProvider>


      </div>


  )
}


export default App
