import './App.css'
import EmployeeComponent from './components/EmployeeComponent'
import FooterComponents from './components/FooterComponents'
import HeaderComponents from './components/HeaderComponents'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponents />

        <Routes>
          {/* // http://localhost:3000 */}
          <Route path='/' element={<ListEmployeeComponent />} />

          {/* // http://localhost:3000/employees */}
          <Route path='/employees' element={<ListEmployeeComponent />} />

          {/* // http://localhost:3000/add-employee */}
          <Route path='/add-employee' element={<EmployeeComponent />} />
           
            {/* // http://localhost:3000/edit-employee */}
            <Route path='/edit-employee/:id' element={<EmployeeComponent/>}></Route>

        </Routes>

        <FooterComponents />
      </BrowserRouter>
    </>
  )
}

export default App
