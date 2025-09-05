import react from 'react'; 
import logo from '../../assets/logo.png';
import authericon from '../../assets/authericon.png'
import vector from '../../assets/vector.png'
import '../Header/Header.css'


const Header = () => {
    return(
        <nav className="d-flex header">
        <div>
         <a href="http://localhost:5173/" target="_blank" rel="noopener noreferrer">
    <img src={logo} width={52} height={42} alt="Logo" />
  </a>

        </div>

         <div className="d-flex gap-2">
        <div className='profile'>
        <img src={authericon} alt="Profile" className="profile-img" />
        </div>

        <div className='d-flex profile_describtion'>
        <h1>Hello</h1>
              
        <div className='d-flex'>
        <div>
        <span className="username">Thomas Shelby</span>
        </div>

          <div>
        <img src={vector} alt="vector" className="vector-img" />   
        </div>

        </div>

        </div>
      </div>

        </nav>
    );
}

export default Header  

