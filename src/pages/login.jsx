import React, { useState } from 'react'
import Footer from '../components/footer'

const LoginPage = ({ onCreateAccount, onForgotPassword, isModal, onClose }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSignIn = (e) => {
    e.preventDefault()
    console.log('Sign in attempt:', formData)
    // Add your authentication logic here
    alert('Sign in successful!')
  }

  const handleCreateAccount = () => {
    if (onCreateAccount) {
      onCreateAccount()
    }
  }

  const handleForgotPassword = () => {
    if (onForgotPassword) {
      onForgotPassword()
    }
  }

  return (
    <div className={`${isModal ? 'w-full' : 'h-screen w-screen'} flex m-0 p-0`} style={isModal ? {height: 'auto'} : undefined}>
        {/* Left Section - Welcome Message */}
        <div 
          className={`flex-1 flex items-center justify-center relative ${isModal ? 'bg-white' : ''}`}
          style={{ minHeight: isModal ? '500px' : '100vh' }}
        >
          <div
            className="bg-gray-800 absolute flex items-center justify-center"
            style={{
              width: isModal ? '600px' : '842px',
              height: isModal ? '600px' : '925px',
              top: isModal ? '-150px' : '-275px',
              left: isModal ? '-250px' : '-298px',
              transform: 'rotate(0deg)',
              opacity: 1,
              borderRadius: '100%'
            }}
          >
            <div className="text-white text-center px-8">
              <h1 
                className="mb-2"
                style={{
                  fontFamily: 'Poetsen One',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  fontSize: isModal ? '40px' : '50px',
                  lineHeight: '100%',
                  letterSpacing: 0,
                  textAlign: 'center'
                }}
              >
                Welcome
              </h1>
              <h2 
                className="mb-2"
                style={{
                  fontFamily: 'Poetsen One',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  fontSize: isModal ? '40px' : '50px',
                  lineHeight: '100%',
                  letterSpacing: 0,
                  textAlign: 'center'
                }}
              >
                To
              </h2>
              <h3 
                style={{
                  fontFamily: 'Poetsen One',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  fontSize: isModal ? '40px' : '50px',
                  lineHeight: '100%',
                  letterSpacing: 0,
                  textAlign: 'center'
                }}
              >
                Reborn 2 Human!
              </h3>
            </div>
          </div>
        </div>

        {/* Right Section - Sign-in Form */}
        <div className="flex-2 relative bg-white" style={{ minHeight: isModal ? '500px' : '100vh' }}>
          {/* Close Button */}
          {isModal && onClose && (
            <button 
              onClick={onClose}
              className="absolute bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors"
              style={{
                width: '66px',
                height: '56px',
                left: '500px',
                top: '24px',
                transform: 'rotate(0deg)',
                opacity: 1,
                borderBottomLeftRadius: '20px'
              }}
            >
              <span className="text-lg font-bold">×</span>
            </button>
          )}

           <div className="max-w-md mx-auto p-8">
             <h2 className="text-3xl font-bold text-black mb-2">Sign in</h2>
             <p className="text-gray-600 mb-8">Your style journey starts here</p>

             <form onSubmit={handleSignIn} className="space-y-6">
               {/* Username Input */}
               <div className="flex items-center">
                 <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center flex-shrink-0">
                   <svg className="w-6 h-6 text-white" viewBox="0 0 24 24">
                     <circle cx="12" cy="8" r="4"/>
                     <path d="M6 20c0-3.314 2.686-6 6-6s6 2.686 6 6"/>
                   </svg>
                 </div>
                 <input
                   type="text"
                   name="username"
                   value={formData.username}
                   onChange={handleInputChange}
                   placeholder="Username"
                   className="flex-1 h-12 px-4 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent text-gray-700 placeholder-gray-400 border-0"
                   required
                 />
               </div>

               {/* Password Input */}
               <div className="flex items-center">
                 <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center flex-shrink-0">
                   <svg className="w-6 h-6 text-white" viewBox="0 0 24 24">
                     <circle cx="16" cy="8" r="3"/>
                     <circle cx="16" cy="8" r="1.5"/>
                     <rect x="8" y="10" width="8" height="2"/>
                     <rect x="6" y="12" width="2" height="4"/>
                     <rect x="8" y="14" width="2" height="2"/>
                   </svg>
                 </div>
                 <input
                   type="password"
                   name="password"
                   value={formData.password}
                   onChange={handleInputChange}
                   placeholder="Password"
                   className="flex-1 h-12 px-4 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent text-gray-700 placeholder-gray-400 border-0"
                   required
                 />
               </div>

               <div className="flex items-center justify-between">
                 <label className="flex items-center space-x-2 cursor-pointer">
                   <input
                     type="checkbox"
                     name="rememberMe"
                     checked={formData.rememberMe}
                     onChange={handleInputChange}
                     className="w-4 h-4 text-gray-800 bg-white border-gray-300 rounded focus:ring-gray-800"
                   />
                   <span className="text-black">Remember me</span>
                 </label>
                 <button
                   type="button"
                   onClick={handleForgotPassword}
                   className="text-black underline hover:text-gray-700 transition-colors"
                 >
                   Forgot password?
                 </button>
               </div>

               <button
                 type="submit"
                 className="w-full h-12 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors"
               >
                 Sign In
               </button>

               <div className="relative">
                 <div className="absolute inset-0 flex items-center">
                   <div className="w-full border-t border-gray-300"></div>
                 </div>
                 <div className="relative flex justify-center text-sm">
                   <span className="px-2 bg-white text-gray-500">OR</span>
                 </div>
               </div>

               <button
                 type="button"
                 onClick={handleCreateAccount}
                 className="w-full h-12 bg-white text-black font-bold border-2 border-black rounded-lg hover:bg-gray-50 transition-colors"
               >
                 Create an Account
               </button>
             </form>
           </div>
         </div>
         {!isModal && <Footer />}
    </div>
  )
}

export default LoginPage
