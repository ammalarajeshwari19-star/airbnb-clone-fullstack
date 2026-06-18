import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaFacebook, FaGoogle, FaApple } from 'react-icons/fa';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4 py-12">
      <div className="w-full max-w-[568px] border border-gray-300 rounded-xl shadow-airbnb bg-white overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4 flex justify-center items-center relative">
          <Link to="/" className="absolute left-6 hover:bg-gray-100 p-2 rounded-full transition">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{display: 'block', fill: 'none', height: '16px', width: '16px', stroke: 'currentcolor', strokeWidth: '3', overflow: 'visible'}}><path d="m20 28-11.29289322-11.2928932c-.39052429-.3905243-.39052429-1.0236893 0-1.4142136l11.29289322-11.2928932"></path></svg>
          </Link>
          <h1 className="font-bold text-[16px]">Sign up</h1>
        </div>
        
        <div className="p-6">
          <h2 className="text-[22px] font-semibold text-gray-900 mb-6 mt-2">Welcome to Airbnb</h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="border border-gray-400 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-black focus-within:border-transparent transition-all mb-4">
              <div className="relative border-b border-gray-400">
                <input 
                  type="text" 
                  required 
                  className="w-full pt-6 pb-2 px-4 outline-none text-[16px] peer bg-white"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder=" "
                />
                <label className="absolute left-4 top-4 text-gray-500 text-[16px] transition-all peer-focus:text-[12px] peer-focus:top-2 peer-focus:text-gray-900 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:top-2 pointer-events-none">
                  Full Name
                </label>
              </div>
              <div className="relative border-b border-gray-400">
                <input 
                  type="email" 
                  required 
                  className="w-full pt-6 pb-2 px-4 outline-none text-[16px] peer bg-white"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder=" "
                />
                <label className="absolute left-4 top-4 text-gray-500 text-[16px] transition-all peer-focus:text-[12px] peer-focus:top-2 peer-focus:text-gray-900 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:top-2 pointer-events-none">
                  Email
                </label>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  required 
                  className="w-full pt-6 pb-2 px-4 outline-none text-[16px] peer bg-white"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder=" "
                />
                <label className="absolute left-4 top-4 text-gray-500 text-[16px] transition-all peer-focus:text-[12px] peer-focus:top-2 peer-focus:text-gray-900 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:top-2 pointer-events-none">
                  Password
                </label>
              </div>
            </div>
            
            <p className="text-[12px] text-gray-900 mb-4 font-medium leading-relaxed">
              By selecting <strong>Agree and continue</strong>, I agree to Airbnb's <span className="underline font-semibold cursor-pointer text-airbnb">Terms of Service</span>, <span className="underline font-semibold cursor-pointer text-airbnb">Payments Terms of Service</span>, and <span className="underline font-semibold cursor-pointer text-airbnb">Nondiscrimination Policy</span> and acknowledge the <span className="underline font-semibold cursor-pointer text-airbnb">Privacy Policy</span>.
            </p>

            <button type="submit" className="w-full bg-airbnb text-white py-3.5 rounded-lg font-semibold text-[16px] hover:bg-airbnbDark transition mt-2">
              Agree and continue
            </button>
          </form>

          <div className="flex items-center my-6 gap-4">
            <div className="flex-1 h-[1px] bg-gray-300"></div>
            <div className="text-[12px] text-gray-500 font-medium">or</div>
            <div className="flex-1 h-[1px] bg-gray-300"></div>
          </div>

          <div className="flex flex-col gap-4">
            <button className="flex items-center justify-between w-full border border-gray-900 rounded-lg p-3.5 hover:bg-gray-50 transition">
              <FaFacebook size={20} className="text-[#1877F2]" />
              <span className="font-semibold flex-1 text-center text-[15px]">Continue with Facebook</span>
              <div className="w-5"></div>
            </button>
            <button className="flex items-center justify-between w-full border border-gray-900 rounded-lg p-3.5 hover:bg-gray-50 transition">
              <FaGoogle size={20} className="text-gray-700" />
              <span className="font-semibold flex-1 text-center text-[15px]">Continue with Google</span>
              <div className="w-5"></div>
            </button>
            <button className="flex items-center justify-between w-full border border-gray-900 rounded-lg p-3.5 hover:bg-gray-50 transition">
              <FaApple size={22} className="text-black" />
              <span className="font-semibold flex-1 text-center text-[15px]">Continue with Apple</span>
              <div className="w-5"></div>
            </button>
          </div>
          
          <div className="mt-8 text-center text-[14px]">
            Already have an account? <Link to="/login" className="font-semibold underline">Log in here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Register;
