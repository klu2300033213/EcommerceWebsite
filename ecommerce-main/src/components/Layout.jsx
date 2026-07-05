import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import CartSidebar from './CartSidebar';

export default function Layout() {
  return (
    <div className="app">
      <Navbar />
      <CartSidebar />
      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}
