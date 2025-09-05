import React from 'react';
import '../../Components/QRPage/Qrdesign.jsx';
import QRCode from '../../Components/QRPage/Qrcode.jsx';
import QRscan from '../../Components/QRPage/Qrscan.jsx';


const ManageQR = () => {
  return (
    <>
    <div className="d-flex manage-qr-container">
      <QRscan />
      <QRCode />
     
    </div>

    </>
  );
};

export default ManageQR;
