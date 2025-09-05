import React from 'react';
import { useState } from 'react';
import activeqrcode from '../../assets/activeqrcode.png';
import RequestAccepted from '../../Components/QRPage/Requestaccepted.jsx';

const qrcodes = [
  { terminal: 'Terminal 1' },
  { terminal: 'Terminal 2' },
  { terminal: 'Terminal 3' },
  { terminal: 'Terminal 4' },
];


const requestqRCodes = [
  {
    title: "All Marketing Sales",
    address: "45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004.",
    date: "Requested on 26.04.202",
  },
  {
    title: "All Marketing Sales",
    address: "45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004.",
   date: "Requested on 26.04.202",
  }
];

const QRCodeList = () => {

  const [activeTab, setActiveTab] = useState("active");

  return (
    <div className="qr-list-section">
      <div className="tabs">
        
        <button className={activeTab === "active" ? "active" : ""}
        onClick={()=> setActiveTab("active")}>
          Active QR Codes
        </button>

        <button className={activeTab==="request" ? "active" : ""}
        onClick={()=> setActiveTab("request")}>QR Code Requests</button>
       
      </div>
      
    {activeTab === "active" && (
        <div className="qr-list">
          {qrcodes.map((qr, idx) => (
            <div key={idx} className="qr-item">
              <img src={activeqrcode} alt="QR" />
              <div>
                <h3 className="qrcode-number">Q201946579</h3>
                <p className="qr-title">
                  All Marketing Sales-
                  <br />
                  MSP09304153513564890231
                </p>
                <p className="terminal">{qr.terminal}</p>
              </div>
            </div>
          ))}
        </div>
      )}



      {activeTab === "request" && (

         <div className="qr-list">
            {requestqRCodes.map((requestqr, idx) =>(
              <>
            <div  key={idx} className="qr-item">
              <img src={activeqrcode} alt="QR" />
              <div>
                <h3 className="qrcode-number">{requestqr.title}</h3>
                <p className="qr-title">
                 {requestqr.address}
                </p>
                <p className="terminal">{requestqr.date}</p>
              </div>
            </div>
            
  <div className='request-accepted'>
                   <RequestAccepted />
                  </div>
      </>
                  
      ))}
    
        </div>
      )}

      <button className="request-btn">Request more QR Codes</button>
    </div>
  );
};

export default QRCodeList;
