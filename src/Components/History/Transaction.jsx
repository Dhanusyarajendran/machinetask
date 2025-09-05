import React, { useEffect, useState } from 'react';
import '../../Components/History/Transaction.css';
import clock from '../../assets/clock.png';
import logotran from '../../assets/logotran.png';
import phonepe from '../../assets/phonepe.png';
import gpay from '../../assets/gpay.png';
import paytm from '../../assets/paytm.png';

// 👇 import Settlement component
import Settlement from './Settlement.jsx';

const SettlementHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(6);
  const [loading, setLoading] = useState(false);

  // 👇 new state for Settlement popup
  const [settleOpen, setSettleOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    const mockData = [
      {
        name: 'Lisa',
        date: '03 Sep, 2021',
        account_icon: logotran, 
        amount: 106023,
        status: 'Pending',
      },
      {
        name: 'Lisa',
        date: '03 Sep, 2021',
        account_icon: phonepe, 
        amount: 1023,
        status: 'Failed',
      },
      {
        name: 'Lisa',
        date: '03 Sep, 2021',
        account_icon: gpay,
        amount: 1023,
        status: 'Success',
      },
      {
        name: 'Lisa',
        date: '03 Sep, 2021',
        account_icon: paytm, 
        amount: 106023,
        status: 'Failed',
      },
      {
        name: 'Lisa',
        date: '03 Sep, 2021',
        account_icon: phonepe, 
        amount: 1023,
        status: 'Failed',
      },
    ];
    setTransactions(mockData);
    setLoading(false);
  }, [page]);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  return (
    <div className="settlement-container">
      <div className="top-bar">
        <h2>Settlement History</h2>
        <button className="download-btn">Download statement</button>
      </div>

      <div className="search-settle">
        <input className="search-bar" placeholder="Search" />
        <div className="settle-notice">
          <img src={clock} alt='clock_icon'/>
          <span>
            Today's total collection will be auto-settled by{' '}
            <strong>08:00AM, 23rd Oct’22</strong> Tomorrow.
          </span>
          {/* 👇 Button to open Settlement */}
          <button 
            className="settle-btn" 
            onClick={() => setSettleOpen(true)}
          >
            Settle Now!
          </button>
        </div>
      </div>

      {/* Table */}
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date & Time</th>
            <th>Account</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center' }}>Loading...</td>
            </tr>
          ) : transactions.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center' }}>No transactions found.</td>
            </tr>
          ) : (
            transactions.map((tx, idx) => (
              <tr key={idx}>
                <td className="amount">{tx.name || 'Unnamed'}</td>
                <td className="amount">{tx.date || 'N/A'}</td>
                <td className='form'>
                  From{' '}
                  <img
                    src={tx.account_icon || 'https://cdn-icons-png.flaticon.com/512/126/126509.png'}
                    alt="icon"
                    className="account-icon"
                  />
                </td>
                <td className="amount">{formatAmount(tx.amount)}</td>
                <td>
                  <span className={`status-badge ${tx.status?.toLowerCase() || 'pending'}`}>
                    {tx.status || 'Pending'}
                  </span>
                </td>
                <td><a href="#" className="view-link">View</a></td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <button 
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          disabled={page === 0}
        >&lt;</button>

        {[1, 2, '...', 7, 8].map((num, i) =>
          num === '...' ? (
            <span key={i} className="ellipsis">{num}</span>
          ) : (
            <button
              key={i}
              className={num === page + 1 ? 'active' : ''}
              onClick={() => setPage(num - 1)}
            >
              {num}
            </button>
          )
        )}

        <button onClick={() => setPage((prev) => prev + 1)}>&gt;</button>
      </div>

      {/* 👇 Settlement Popup */}
      {settleOpen && (
        <div className="settlement-modal">
          <div className="settlement-content">
            <Settlement />
            <button 
              className="close-btn" 
              onClick={() => setSettleOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettlementHistory;
