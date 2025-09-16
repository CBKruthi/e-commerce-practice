import CommonForm from "@/components/common/form";
import { loginFormControls } from "@/config";
import { Link } from "react-router-dom";
import { useState } from "react";

function AuthLogin() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  function onSubmit(e) {
    e.preventDefault(); 
    console.log('Login Data:', formData);
    // handle login logic here
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Login to your account</h1>
      <p className="mt-2">
        Sign in to your account to continue
        <br />  
        Don't have an account?
        <Link className="font-medium ml-2 text-primary hover:underline" to="/auth/register">
          Register
        </Link>
      </p>
      <CommonForm
        formControls={loginFormControls}
        buttonText={'Sign in'}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />
    </div>
  );
}

export default AuthLogin;
