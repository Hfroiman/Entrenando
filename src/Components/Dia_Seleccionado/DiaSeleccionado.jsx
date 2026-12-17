import Dia_musculo from './Dia_Musculos/Dia_musculo'
import Planificacion from './Planificacion/Planificacion.jsx'
import './DiaSeleccionado.css'

const DiaSeleccionado = () => {
  return (
    <div className='seleccionado-body'>
        <h1>Mi entrenamiento</h1>
        <section className='seleccionado-dia'>
            <Dia_musculo/>
        </section>
        <section className='seleccionado-semanas'>
            <button>Semana 1</button>
            <button>Semana 2</button>
            <button>Semana 3</button>
            <button>Semana 4</button>
        </section>
        <section className='seleccionado-rutinas'>
            <Planificacion/>
        </section>
        <section className='seleccionado-btn'>
            <button>Registrar entrenamiento</button>
        </section>
    </div>
  )
}

export default DiaSeleccionado