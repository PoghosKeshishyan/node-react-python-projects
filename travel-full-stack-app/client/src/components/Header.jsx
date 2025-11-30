import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from './Navbar';
import { SelectLanguage } from './SelectLanguage';

export function Header({ headerContent, navbar }) {
  const [showNavbar, setShowNavbar] = useState(false);

  const handleScroll = () => {
    setShowNavbar(false);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header>
      <div className='menubar' onClick={() => setShowNavbar(!showNavbar)}>
        <img src={`${process.env.REACT_APP_BACKEND_URL}/${headerContent.menubar_icon_url}`} alt='menubar_icon_url' />
      </div>

      <Link to='/' className='logo'>{headerContent.logo}</Link>
      <Navbar navbar={navbar} showNavbar={showNavbar} handleToggleNavbar={() => setShowNavbar(!showNavbar)} />
      <SelectLanguage headerContent={headerContent} />
    </header>
  );
}