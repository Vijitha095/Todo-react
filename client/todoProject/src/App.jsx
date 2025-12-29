import {Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import './bootstrap.min.css'
import { ToastContainer } from 'react-toastify'
import Home from './components/Home'
import Add from './components/Add'

function App() {
 

  return (
    <>
       <Routes>
            <Route path='register' element={<Register/>}/>
            <Route path='/' element={<Login/>}/>
            <Route path='home' element={<Home/>}/>
            <Route path='add' element={<Add/>}/>
       </Routes>

       <ToastContainer/>
    </>
  )
}

export default App
