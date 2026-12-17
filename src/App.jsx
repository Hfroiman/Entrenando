import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import InicioSesion from './Components/InicioSesion/InicioSesion'
import Home from './Components/Home/Home'
import DiaSeleccionado from './Components/Dia_Seleccionado/DiaSeleccionado'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={ <InicioSesion/>}/>
        <Route path='/Home' element={<Home/>}/>
        <Route path='/DiaSeleccionado' element={<DiaSeleccionado/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
