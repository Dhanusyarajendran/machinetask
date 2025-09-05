import React from "react";
import profilebanner from '../../assets/profilebanner.png';
import Profilecards from '../../Components/Profile/Profilecards.jsx';
import profilepageicon from '../../assets/profilepageicon.png';
import leftarrow from '../../assets/leftarrow.png';
import Businesscards from '../../Components/Profile/Businesscards.jsx';




const Profilebanner = () =>{
    return(
        <div>
        <div className=" promo-banner">
              <div className="banner-content">
                <h2>
                  Pay <span className="highlight">₹1/month*</span> for the{" "}
                  <span className="bold">QPay POS Device</span>
                </h2>
                <p className="subtext">One device for accepting all modes of payments</p>
                <button className="download-btn">Download App Now!</button>
              </div>
        
              <div className="banner-image">
                <img src={profilebanner} alt="POS Illustration" />
              </div>
        </div>

            <div className="d-flex gap-3">
                <Profilecards image={profilepageicon} number="XXXX 9820" text="ICICI Bank | Chennai Egmore Branch" icon={leftarrow} />
                <Profilecards image={profilepageicon} number="XXXX 9820" text="ICICI Bank | Chennai Egmore Branch" icon={leftarrow} />
                <Profilecards image={profilepageicon} number="XXXX 9820" text="ICICI Bank | Chennai Egmore Branch" icon={leftarrow} />
                <Profilecards image={profilepageicon} number="XXXX 9820" text="ICICI Bank | Chennai Egmore Branch" icon={leftarrow} />
            </div>


            <div>
                <Businesscards />
            </div>

        </div>

          

    )

}

export default Profilebanner;