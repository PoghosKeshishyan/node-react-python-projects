import { useState } from 'react';
import '../styles/Header.css';

export function Header({ headerData }) {
    const [showNavbar, setShowNavbar] = useState(false);

    return (
        <header>
            <div className="container">
                <div className="row">

                    <a href="/" className="logo">
                        <img src={headerData.logo.image} alt="logo" />
                        {headerData.logo.title}
                    </a>

                    <nav className={`navbar ${showNavbar ? 'active' : ''}`}>
                        {
                            headerData.navbar.map(item => (
                                <a href={item.url} key={item.id}>
                                    {item.title}
                                </a>
                            ))
                        }
                    </nav>

                    <div 
                      className="fa-solid fa-bars" id="menu-bar" 
                      onClick={() => setShowNavbar(!showNavbar)} 
                    />

                </div>
            </div>
        </header>
    );
}