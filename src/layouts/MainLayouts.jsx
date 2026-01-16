import { Outlet } from 'react-router-dom';
import Header from '../components/header';  // Updated from Navbar
import Footer from '../components/Footer';

const MainLayouts = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header - Fixed Top */}
      <Header />
      
      {/* Main Content - Fills remaining space */}
      <main className="flex-1">
        <Outlet />
      </main>
      
      {/* Footer - Pushed to Bottom */}
      <Footer />
    </div>
  );
};

export default MainLayouts;
