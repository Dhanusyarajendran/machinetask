import React from "react";
import '../../Components/Home/Homebanner.css';
import billpayment from '../../assets/billpayment.png'
import Box from "../../Components/Home/Box.jsx";
import Profiles from '../../Components/Home/Profiles.jsx';
import progresscircle from '../../assets/progresscircle.png';
import qrcode from '../../assets/qrcode.png';
import Card from '../../Components/Home/Card.jsx';

const Banner = () => {
  return (
    <div className="banner">
    <div className=" promo-banner">
      <div className="banner-content">
        <h2>
          Pay <span className="span-bold">₹1/month*</span> for the{" "}
          <span className="span-bold">QPay POS Device</span>
        </h2>
        <p className="subtext">One device for accepting all modes of payments</p>
        <button className="download-btn">Download App Now!</button>
      </div>

      <div className="banner-image">
        <img src={billpayment} alt="POS Illustration" />
      </div>

    </div>

    <div className="d-flex" style={{marginTop:"20px", gap:"16px"}}>
      <Box number="1.5k" text="Account Holders"/>
      <Box number="2.1k" text="Transactions"/>
      <Box number="2.3k" text="Settlement"/>
      <Box number="45k" text="QR Orders"/>
    </div>

    <div className="d-flex gap-4">
      <Profiles title="profile" images={progresscircle} subtitle="Complete your profile" list1="Personal KYC" list2="Company KYC" list3="Onboarding details" button="Next"/>
      <Profiles title="QR" images={qrcode} subtitle="Order QR" list1="Receive Payment" list2="Order new QRs" list3="Download QR" button="View more"/>
      
    </div>

    <div className="d-flex gap-4">
      <Card title="Settlement" button="Settle Now"/>
      <Card title="Total Transactions" button="view All" />
    </div>

</div>

  );
};

export default Banner; 






