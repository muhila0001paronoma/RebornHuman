
import React, { useState, useEffect } from 'react'
import './App.css'
import HomePage from './pages/home'
import ServicesPage from './pages/services'
import LoginPage from './pages/login'
import CreateAccountPage from './pages/createaccount'
import ForgotPasswordPage from './pages/forgotpassword'
import ProductsPage from './pages/products'
import AboutUsPage from './pages/about'
import ContactPage from './pages/contact'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [loginModalOpen, setLoginModalOpen] = useState(false)

  const showLogin = () => setCurrentPage('login')
  const showCreateAccount = () => setCurrentPage('createaccount')
  const showForgotPassword = () => setCurrentPage('forgotpassword')
  const showHome = () => setCurrentPage('home')
  const showServices = () => setCurrentPage('services')
  const showProducts = () => setCurrentPage('products')
  const showAbout = () => setCurrentPage('about')
  const showContact = () => setCurrentPage('contact')

  const openLoginModal = () => setLoginModalOpen(true)
  const closeLoginModal = () => setLoginModalOpen(false)
  const goToCreateFromModal = () => {
    closeLoginModal()
    showCreateAccount()
  }
  const goToForgotFromModal = () => {
    closeLoginModal()
    showForgotPassword()
  }

  useEffect(() => {
    if (!loginModalOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeLoginModal()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [loginModalOpen])

  return (
    <div>
      {currentPage === 'home' ? (
        <>
          <HomePage onSignIn={openLoginModal} onProducts={showProducts} onAbout={showAbout} onContact={showContact} onServices={showServices} />
          {loginModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={closeLoginModal}>
              <div className="relative w-full max-w-4xl mx-4 rounded-2xl bg-white shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                <LoginPage isModal onCreateAccount={goToCreateFromModal} onForgotPassword={goToForgotFromModal} onClose={closeLoginModal} />
              </div>
            </div>
          )}
        </>
      ) : currentPage === 'services' ? (
        <ServicesPage onSignIn={openLoginModal} onProducts={showProducts} onAbout={showAbout} onHome={showHome} onContact={showContact} />
      ) : currentPage === 'products' ? (
        <ProductsPage onHome={showHome} onSignIn={openLoginModal} onContact={showContact} />
      ) : currentPage === 'about' ? (
        <AboutUsPage onHome={showHome} onSignIn={openLoginModal} onContact={showContact} />
      ) : currentPage === 'contact' ? (
        <ContactPage onHome={showHome} onSignIn={openLoginModal} />
      ) : currentPage === 'login' ? (
        <LoginPage onCreateAccount={showCreateAccount} onForgotPassword={showForgotPassword} />
      ) : currentPage === 'createaccount' ? (
        <CreateAccountPage onBackToLogin={showLogin} />
      ) : (
        <ForgotPasswordPage onBackToLogin={showLogin} />
      )}
    </div>
  )
}

export default App
