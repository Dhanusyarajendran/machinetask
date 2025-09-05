import React from "react";
import '../../Components/Profile/profilecards.css';
import homeicon from '../../assets/homeicon.png';
import leftarrow from '../../assets/leftarrow.png';

const BankCard = ({image, icon, number, text}) => {
  return (
    <div className="bank-card">
      <div className="card-header">
        <img src={image} alt="home_icon" className="homeimg_icon"/>
         <img src={icon} alt="leftarrow_icon" className="leftarrow_icon"/>
      </div>
      <p className="account-number">{number}</p>
      <p className="bank-info">{text}</p>
    </div>
  );
};

export default BankCard;
