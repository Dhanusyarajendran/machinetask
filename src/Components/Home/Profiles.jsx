import React from "react";
import progresscircle from '../../assets/progresscircle.png';
import '../../Components/Home/profiles.css';

const ProfileCompletion = ({title, images, subtitle, list1, list2, list3, button}) => {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <h4>{title}</h4>

        <div className="progress-section">
          <div className="progress-image">
            <img src={images} width={"184px"} height={"184px"} alt="Progress Circle" />
          </div>

          <div className="profile-info">
            <h5>{subtitle}</h5>
            <ul>
              <li>{list1}</li>
              <li>{list2}</li>
              <li>{list3}</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <button className="next-btn">{button}</button>
      </div>
    </div>
  );
};

export default ProfileCompletion;
