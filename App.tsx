import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Publish from './pages/Publish';
import Messages from './pages/Messages';
import ChatDetail from './pages/ChatDetail';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import ItemDetail from './pages/ItemDetail';
import TransactionQR from './pages/TransactionQR';
import MyListings from './pages/MyListings';
import PurchaseHistory from './pages/PurchaseHistory';
import StudentVerification from './pages/StudentVerification';
import Review from './pages/Review';
import CategoryList from './pages/CategoryList';
import BottomNav from './components/BottomNav';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const hideNavRoutes = [
    '/login',
    '/register',
    '/publish',
    '/transaction',
    '/item',
    '/messages/',
    '/verify',
    '/review',
    '/category'
  ];
  const shouldShowNav = !hideNavRoutes.some(route => location.pathname.startsWith(route));

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light dark:bg-background-dark shadow-2xl relative overflow-hidden">
      {children}
      {shouldShowNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/publish" element={<Publish />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/messages/:id" element={<ChatDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/listings" element={<MyListings />} />
          <Route path="/profile/purchases" element={<PurchaseHistory />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/item/:id" element={<ItemDetail />} />
          <Route path="/transaction/:id" element={<TransactionQR />} />
          <Route path="/verify" element={<StudentVerification />} />
          <Route path="/review/:id" element={<Review />} />
          <Route path="/category/:categoryId" element={<CategoryList />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;