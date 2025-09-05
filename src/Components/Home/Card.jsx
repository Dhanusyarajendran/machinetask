import React from 'react';
import '../../Components/Home/Card.css';
import arrow from '../../assets/arrow.png'

const transactions = [
  { name: 'Ibrahim', date: '23 Oct, 09:15 AM', amount: '+₹90' },
  { name: 'Ibrahim', date: '23 Oct, 09:15 AM', amount: '+₹90' },
  { name: 'Ibrahim', date: '23 Oct, 09:15 AM', amount: '+₹90' },
];

const SettlementCard = ({title, button}) => {
  return (
    <div className="settlement-card">
      <div className="settlement-header">
        <div>
          <p className="settlement-title">{title}</p>
          <p className="settlement-amount">₹1,23,816.19</p>
        </div>
        <div className="settlement-arrow"><img src={arrow} /></div>
      </div>

      <hr className="divider" />

      <div className="transaction-list">
        {transactions.map((item, index) => (
          <div className="transaction-item" key={index}>
            <div>
              <p className="transaction-name">{item.name}</p>
              <p className="transaction-date">{item.date}</p>
            </div>
            <p className="transaction-amount">{item.amount}</p>
          </div>
        ))}
      </div>

      <button className="settle-button">{button}</button>
    </div>
  );
};

export default SettlementCard;
