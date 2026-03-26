import logo from './logo.svg';
import './App.css';
import SignUp from './componenets/SignUp';
import SignIn from './componenets/SignIn';
import Addproduct from './componenets/Addproduct';
import Getproduct from './componenets/Getproduct';
import Mpesa from './componenets/Mpesa';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Navbar from './componenets/Navbar';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
        <h1>Exam Management Store</h1>
      </header>
      <Navbar/>
      
      <Routes>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/signin'element={<SignIn/>}/>
        <Route path='/addproduct' element={<Addproduct/>}/>
        <Route path='/getproduct' element={<Getproduct/>}/>
        <Route path='/mpesa' element={<Mpesa/>}/>

      </Routes>

        <footer className='bg-dark text-white'>
          <p>Developed by Abel Magomere &copy; 2026</p>
        </footer>






    </div>
    </BrowserRouter>
  );
  
}





export default App;
