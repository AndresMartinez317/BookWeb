import Header from './pages/Header/Header';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard/Dashboard';
import NoMatch from './pages/NoMatch/NoMatch';
import PostEmployee from './pages/employee/postEmployee';
import UpdateEmployee from './pages/employee/UpdateEmployee';

function App() {
  return (
   <>
    <Header />
    <Routes>
      <Route path='/' element={<Dashboard/>} />
      <Route path='/employee' element={<PostEmployee/>} />
      <Route path='/employee/:id' element={<UpdateEmployee/>} />
      <Route path='*' element={<NoMatch/>} />
    </Routes>
   </>
  );
}

export default App;
