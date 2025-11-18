import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/home_Page/HomePage'
import SaingIn from './pages/sangIn/SaingIn'
import Students from './pages/students/Students'
import Payment from './pages/paymet/Paymet'
import Dashbord from './pages/dashbord/Dashbord'
// import Form from './components/form/Form'


const App = () => {
  const [signed, setSigned] = useState(false)
    const [changed, setChanged] = useState(false)

  if (signed) {
  return (
    
      <div className='flex flex-1 relative w-full'>
        {/* <Form/> */}
        <Dashbord />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/students' element={<Students  changed={changed} setChanged={setChanged}  />} />
          <Route path='/payment' element={<Payment />} />
        </Routes>
      </div>
    )
  } else if (!signed) {
    return (
      <div>
        <SaingIn setSigned={setSigned}  />
      </div>
    )
  }


}

export default App