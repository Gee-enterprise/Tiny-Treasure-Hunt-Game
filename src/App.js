import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import Signup from './components/Signup';
import Signin from './components/Signin';
import Getproducts from './components/Getproducts';
import Addproduct from './components/Addproduct';
import Mpesapayment from './components/Mpesapayment';
import { BrowserRouter, Link,Route,Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
function App() {
  return (
    <BrowserRouter>
    <div className="App">

      {/* navbar goes here  */}
      <Navbar />
     <header className="App-header">
      <h1 className='text-primary'></h1>
      </header>
      
    <Link to="/signup" ></Link>
    <Link to="/signin"></Link>
    <Link to="/"></Link>
    <Link to="/addproduct" ></Link>
      <Routes>
        <Route path='/'element={<Getproducts/>}/>
        <Route path='/signup'element={<Signup/>}/>
        <Route path='/signin'element={<Signin/>}/>
        <Route path='/addproduct'element={<Addproduct/>}/>
        <Route path='/makepayment'element={<Mpesapayment/>}/>
      </Routes>

      
    </div>
    </BrowserRouter>
  );
}

export default App;
