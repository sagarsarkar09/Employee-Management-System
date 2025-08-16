import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Email is:", email);
    console.log("Password is:", password);

    setEmail("");
    setPassword("");
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="border-2 border-red-600 p-8 rounded-lg">
        <form 
          onSubmit={submitHandler}
          className="flex flex-col gap-4 items-center justify-center"
        >
          <input 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border-2 border-red-600 rounded-full px-4 py-2 outline-none"
            type="email"
            placeholder="Enter your email"
          />
          <input 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border-2 border-emerald-600 rounded-full px-4 py-2 outline-none"
            type="password"
            placeholder="Enter your password"
          />
          <button 
            type="submit"
            className="text-black bg-transparent border-2 border-emerald-600 rounded-full px-6 py-2"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
