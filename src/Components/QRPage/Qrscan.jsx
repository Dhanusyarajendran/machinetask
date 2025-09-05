import React from 'react';
import Qrscanner from '../../assets/Qrscanner.png';
import qrlogo from '../../assets/qrlogo.png';
import download from '../../assets/download.png';
import share from '../../assets/share.png';


const QRCodeCard = () => {
  return (
    <div >
         <h1 className='qrcode-title'>Manage QR/POS</h1>
    <div className="qr-card">
      <div className="logo"><img src={qrlogo}></img></div>
      <img src={Qrscanner} alt="QR Code" className="qr-image" />
      <p className="upi-id">UPI ID: <span>9876543210@qpay</span></p>
      <p className="user-name">Ibrahim Mohammedali</p>
      <div className="button-group">
        <button className="btn download">
          <img src={download} className='button-alter' alt="button-icon"/> Download 
          </button>
        <button className="btn download"> <img src={share} className='button-alter' alt="share-icon"/>Share</button>
      </div>
    </div>
      </div>
  );
};

export default QRCodeCard;

