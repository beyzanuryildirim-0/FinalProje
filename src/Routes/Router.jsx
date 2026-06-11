
import {Routes, Route} from 'react-router-dom'
import { Anasayfa } from '../pages/Anasayfa'
import { Sepetim } from '../pages/Sepetim'

export const Router = () => {
  return (
    <Routes>
        <Route path='/' element={<Anasayfa/>} />
        <Route path='/sepetim' element={<Sepetim/>} />

    </Routes>
  )
}
