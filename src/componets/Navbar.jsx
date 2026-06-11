
import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
  
    <nav className="bg-[#3b62cc] text-white px-12 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Sol Logo Alanı */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-wide">
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
          <span>B&B</span>
        </Link>

        {/* Sağ Menü Linkleri */}
        <div className="flex gap-8 text-[15px] font-medium">
          <Link to="/" className="hover:opacity-80 transition-opacity">Anasayfa</Link>
          <Link to="/sepetim" className="hover:opacity-80 transition-opacity">Sepetim</Link>
        </div>
      </div>
    </nav>
  );
}
  
