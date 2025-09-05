import React from 'react';
import '../../Components/History/Settlement.css';

const Settlement = () => {
  return (
    <div className="container">
      <div className="header">
        <h2>Manage QR/POS</h2>
        <button className="close-btn">×</button>
      </div>

      <div className="collection-section">
        <div className="collection-item">
          <span role="img" aria-label="bank">🏦</span> Today's Total Collection
        </div>
        <div className="collection-amount">₹1,023</div>
        <div className="settled-status">
          <span role="img" aria-label="check">✅</span> Already Settled
        </div>
        <div className="settled-amount">₹100</div>
      </div>
      

      <div className="settlement-details">
        <h5>SETTLEMENT CALCULATION</h5>
        <div className="detail-row">
          <span>Amount yet to be settled</span>
          <span>IBRAHIM MOHAMMEDALI</span>
        </div>
        <div className="detail-row">
          <span>Past pending amount</span>
          <span>092141241127</span>
        </div>
        <div className="detail-row">
          <span>Charges</span>
          <span>07, Aug 2024</span>
        </div>
      </div>

      <div className="collection-footer">
        <div className="collection-item">
          <span role="img" aria-label="bank">🏦</span> Today's Total Collection
        </div>
        <div className="collection-amount">₹1,023</div>
      </div>

      <div className="settle-now-box">
        <p className="note">
          Tap ‘Settle Now’ to instantly get settlements in your bank account.
        </p>
        <p className="charge-note">Settle Now is Chargeable</p>
        <button className="settle-btn">Settle Now</button>
      </div>
    </div>
  );
};

export default Settlement;
