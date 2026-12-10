import Link from 'next/link'
import './index.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Link href="/" className="logo-link">
          <span className="logo-badge">FW</span>
          <span className="logo-text">FitWave</span>
        </Link>
        <nav className="nav-links">
          <Link href="/" className="nav-item">
            Home
          </Link>
          <Link href="/classes" className="nav-item">
            Classes
          </Link>
          <Link href="/trainers" className="nav-item">
            Trainers
          </Link>
          <Link href="/membership" className="nav-item">
            Membership
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header