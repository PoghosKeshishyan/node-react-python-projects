export function Navbar({ navbar, showNavbar, handleToggleNavbar }) {
    return (
        <nav className={`Navbar ${showNavbar ? 'active' : ''}`}>
            {
                navbar.map(item => (
                    <a href={item.url} key={item.id} onClick={handleToggleNavbar}>
                        {item.title}
                    </a>
                ))
            }
        </nav>
    );
}