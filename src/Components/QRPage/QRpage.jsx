import react from 'react';
import Navbar from '../Home/Navbar.jsx';
import Qrdesign from '../../Components/QRPage/Qrdesign.jsx';
import '../../Components/QRPage/Qrdesign.css';
// import Box from './Box.jsx';

const Home = () =>{
    return(
        <>
         <div className='d-flex gap-5' style={{marginLeft:"80px", marginRight:"80px", marginTop:"64px", marginBottom:"44px"}}>
         <Navbar />
        
         <Qrdesign />
       </div>
        

        </>
    )

}

export default Home 