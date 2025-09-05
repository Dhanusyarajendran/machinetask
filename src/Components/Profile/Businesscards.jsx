import React from "react";
import '../../Components/Profile/Businesscards.css';
import speakericon from '../../assets/speakericon.png';
import machineicon from '../../assets/machineicon.png';
import stafficon from '../../assets/stafficon.png';
import paymenticon from '../../assets/paymenticon.png';
import languageicon from '../../assets/languageicon.png';

const services = [
  {  icon: speakericon, label: "Smart Speaker" },
  {  icon: machineicon, label: "Machine" },
];

const machines = [
    {icon:stafficon, label:"Payment Settings"},
    {icon:paymenticon, label:"Manage Staff"},
    {icon:languageicon, label:"Change Language"}
]

const BusinessServices = () => {
  return (
    <div className='d-flex'>
    <div className="services-container">
      <h4 className="services-title">BUSINESS SERVICES</h4>
      <div className="services-list">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <img src={service.icon} alt={service.label} className="service-icon" />
            <p className="service-label">{service.label}</p>
          </div>
        ))}
     
    </div>
    </div>

      <div className="services-container">
      <h4 className="services-title">MANAGE BUSINESS</h4>
      <div className="services-list">
        {machines.map((machine) => (
          <div key={machine.id} className="service-card">
            <img src={machine.icon} alt={machine.label} className="service-icon" />
            <p className="service-label">{machine.label}</p>
          </div>
        ))}
      </div>
    </div>

    </div>
    
  );
};


export default BusinessServices;
