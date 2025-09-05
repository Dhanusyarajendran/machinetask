import React, { useState } from "react";
import '../../Components/QRPage/Requestaccepted.css';
import click from '../../assets/click.png';

const RequestAccepted = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (

    <div className="request-accepted">
      <div className="step-header" onClick={toggleOpen}>

        <div className="step completed">
          <img src={click} alt="checkmark_icon" className="click_icon"></img>
          <span className="step-text">QR Request Accepted</span>
        </div>


        <span className="arrow">{isOpen ? "▲" : "▼"}</span>
      </div>


      {isOpen && (
        <div className="steps-list">
          <div className="step inactive">
            <span className="circle" />
            <span className="step-text">Awaiting Production</span>
          </div>
          <div className="step inactive">
            <span className="circle" />
            <span className="step-text">Awaiting Dispatch</span>
          </div>
          <div className="step inactive">
            <span className="circle" />
            <span className="step-text">Awaiting Delivery</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestAccepted;
