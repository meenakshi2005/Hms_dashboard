import React from 'react';
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";
import "../assets/css/font-awesome.min.css";
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div class="main-wrapper" style={{ width:'100vw' ,marginTop:"10%"}}>
 
      <div className="content">
    <div class="main-wrapper account-wrapper" >
        <div class="account-page">
			<div class="account-center">
				<div class="account-box">
                    <form action="http://dreamguys.co.in/preclinic/template/index.html" class="form-signin">
						<div class="account-logo">
                <a href="index-2.html">
                  <h3 style={{padding:"10px",color:"#13C5DD"}}>Hospital</h3>
                  {/* <img src="images/logo-dark.png" alt="Logo" /> */}
                </a>
              </div>
              <div className="form-group">
                <label>Username or Email</label>
                <input type="text" autoFocus className="form-control" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" className="form-control" />
              </div>
              <div className="form-group text-right">
                <a href="forgot-password.html">Forgot your password?</a>
              </div>
              <div className="form-group text-center">
                <button type="submit" className="btn btn-primary account-btn"><Link to="/home" style={{color:"white"}}>Login</Link></button>
              </div>
              <div className="text-center register-link">
                Don’t have an account? <Link to="/">Register Now</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
     </div>
     </div>
   
     </div>
  );
}
