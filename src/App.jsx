import{BrowserRouter,Routes,Route}from'react-router-dom';
import NavBar from './componates/NavBar';
import Home from './pages/Home';
 
const App = () => {
  return (
    <BrowserRouter>
    <div className="bg-green-500 text-white min-h-screen">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
    </BrowserRouter>
  )
}
export default App    
      