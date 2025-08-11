
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './page/Home/home.jsx';
import Create from './page/Create/create.js';
import Update from './page/Update/update.js';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/create' element={<Create />} />
        <Route path='/update/:id' element={<Update />} />
        <Route element={console.log("HELLO")}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
