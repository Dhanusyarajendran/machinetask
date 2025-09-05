import React from 'react';
import Navbar from '../Home/Navbar.jsx';
import Profilebanner from '../Profile/Profilebanner.jsx';



const Profile = () =>{
    return(
        <>
         <div className='d-flex gap-5' style={{marginLeft:"80px", marginRight:"80px", marginTop:"64px", marginBottom:"44px"}}>
         <Navbar />
         <Profilebanner  />
       </div>
       
         
        </>
    )

}

export default Profile 




