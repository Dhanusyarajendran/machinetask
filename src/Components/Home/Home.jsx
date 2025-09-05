import react from 'react';
import Navbar from '../Home/Navbar.jsx';
import Homebanner from '../Home/Homebanner.jsx'
// import Box from './Box.jsx';

const Home = () =>{
    return(
        <>
         <div className='d-flex gap-5' style={{marginLeft:"80px", marginRight:"80px", marginTop:"64px", marginBottom:"44px"}}>
         <Navbar />
         <Homebanner />
       </div>
        

        </>
    )

}

export default Home  