import React from 'react';
import LoginForm from '../components/LoginForm';

const Login = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-cover bg-center relative" 
         style={{ 
           backgroundImage: `linear-gradient(rgba(135, 206, 235, 0.7), rgba(135, 206, 235, 0.7)), url('https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80')`,
           backgroundSize: 'cover',
           backgroundPosition: 'center'
         }}>
      {/* Top badges */}
      <div className="absolute top-8 right-8 flex gap-4">
        <div className="w-24 h-28 bg-white/30 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-lg border border-white/20">
          <img 
            src="/Badge_of_the_Indian_Air_Force.png" 
            alt="Indian Air Force Badge" 
            className="w-20 h-24 object-contain drop-shadow-lg"
          />
        </div>
      </div>
      
      {/* Login Card */}
      <div className="relative z-10 flex w-full max-w-3xl rounded-lg shadow-2xl overflow-hidden bg-white/10 backdrop-blur-md">
        {/* Logo Section */}
        <div className="flex flex-col items-center justify-center bg-gradient-to-b from-[#1a3d6e] to-[#2a4d7e] p-8 w-1/3 min-h-[450px]">
          <img 
            src="/Badge_of_the_Indian_Air_Force.png" 
            alt="Indian Air Force Badge" 
            className="w-32 h-36 object-contain mb-4 drop-shadow-xl"
          />
          <span className="text-yellow-400 text-5xl font-bold tracking-wider">IAF</span>
        </div>
        
        {/* Form Section */}
        <div className="flex-1 flex flex-col justify-center px-10 py-8 bg-gradient-to-br from-[#4a90e2] to-[#5ba0f2] relative">
          <button className="absolute top-4 right-4 w-8 h-8 rounded bg-orange-500 flex items-center justify-center text-white text-xl font-bold hover:bg-orange-600 transition">
            ×
          </button>
          <h2 className="text-white text-2xl font-semibold mb-6">Secure Login</h2>
          <LoginForm />
        </div>
      </div>
      
      {/* Bottom decoration */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/60 text-xs">
        Powered by Indian Air Force
      </div>
    </div>
  );
};

export default Login;
