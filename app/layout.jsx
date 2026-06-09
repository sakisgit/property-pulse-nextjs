
import Navbar from '@/component/Navbar';
import '@/assets/styles/globals.css';

export const metadata = {
    title: 'Property Pulse',
    keywords: 'rental,real estate, property',
    description: 'Find the perfect rental property',
};

const MainLayout = ({ children }) => {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
};

export default MainLayout;
