export default function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="#">Your Name</a>
        <button 
          className="nav-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <nav className="nav">
          <ul className={`menu ${menuOpen ? 'active' : ''}`}>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
