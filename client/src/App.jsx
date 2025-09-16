import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AuthLogin from './pages/auth/login'
import { Route, Routes } from 'react-router-dom';
import AuthRegister from './pages/auth/register';
import AuthLayout from './components/auth/layout'; 
import AdminLayout from './components/admin-view/layout';
import AdminDashboard from './pages/admin-view/dashboard';
import AdminProducts from './pages/admin-view/products';
import AdminOrders from './pages/admin-view/orders';
import AdminFeatures from './pages/admin-view/features';    
import ShoppingLayout from './components/shoping-view/layout';
import ShoppingHeader from './components/shoping-view/header';
import NotFound from './pages/not-found/index'
import ShoppingList from './pages/listing';
import ShoppingCheckout from './pages/checkout';
import ShoppingAccount from './pages/account';
import ShoppingHome from './pages/home';
import CheckAuth from './components/common/check-auth'
import UnauthPage from './pages/unauth-page/index';


// import ShoppingHome from './pages/shopping-view/home';
// import ShoppingProductDetails from './pages/shopping-view/product-details';
// import ShoppingCart from './pages/shopping-view/cart';
// import ShoppingCheckout from './pages/shopping-view/checkout';


function App() {

  const isAuthenticated = false; // Example authentication status
  const user = { name:'Kruthi',role: 'admin' }; // Example user object with role

  return (
    <div className='flex flex-col overflow '>
      <Routes>
  {/* Auth routes */}
  
    <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<AuthLogin />} />
          <Route path="register" element={<AuthRegister />} />
        </Route>


  {/* Admin routes */}
  <Route
    path="/admin"
    element={
      <CheckAuth isAuthenticated={isAuthenticated} user={user}>
        <AdminLayout />
      </CheckAuth>
    }
  >
    <Route path="dashboard" element={<AdminDashboard />} />
    <Route path="products" element={<AdminProducts />} />
    <Route path="orders" element={<AdminOrders />} />
    <Route path="features" element={<AdminFeatures />} />
  </Route>

  {/* Shopping routes */}
  <Route
    path="/shop"
    element={
      <CheckAuth isAuthenticated={isAuthenticated} user={user}>
        <ShoppingLayout />
      </CheckAuth>
    }
  >
    <Route path="home" element={<ShoppingHome />} />
    <Route path="listing" element={<ShoppingList />} />
    <Route path="checkout" element={<ShoppingCheckout />} />
    <Route path="account" element={<ShoppingAccount />} />
  </Route>

  {/* Unauthorized page */}
  <Route path="/unauth-page" element={<UnauthPage />} />

  {/* Catch-all */}
  <Route path="*" element={<NotFound />} />
</Routes>

    </div>
  
  )
}

export default App
