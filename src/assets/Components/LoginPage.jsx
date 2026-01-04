import React, { useState } from "react";
import login_page from "../Images/login_page.png";

function LoginPage() {
  const [Mobile, setMobile] = useState("");
  function  handleButton(){
    setMobile("");
  }
  return (
    <div className="w-full bg-orange-50 h-110">
      <div className="h-96 w-70  mx-auto  ">
        <div className="w-70 h-40 rounded-md">
          <img src={login_page} alt="gttrr" />

          <p className="font-semibold  mt-4 ml-6 text-grey-500">
            Login <span className="text-xs">or</span> SignUp
          </p>
          <input
            type="tel"
            maxLength={10}
            value={Mobile}
            placeholder="  +91 | Mobile Number "
            onChange={(e) => setMobile(e.target.value)}
            className="border border-grey-300 w-60
          ml-6 my-4"
          />

          
        
          <div className="text-xs ml-5 mr-5">
            <p>
              By continuing,I agree to the{" "}
              <span className="text-fuchsia-500"> Terms of use</span>&{" "}
              <span className="text-fuchsia-500">Privacy Policy</span>and i am
              above 18 years old
            </p>
          </div>
          <div>
         <button onClick={handleButton}
          className="w-full mt-4 bg-pink-600 text-white py-2 rounded-md text-sm hover:bg-pink-700 m-auto"
        >

          Continue
          </button >
          </div>
          <h6 className="text-xs ml-5">
            Have troubling loging?{" "}
            <span className="text-fuchsia-500">Get help</span>
          </h6>
        </div>
      </div>
    </div>
  );
}
export default LoginPage;
