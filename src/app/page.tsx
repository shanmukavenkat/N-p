import Link from 'next/link'
import Header from './components/Header'
import './page.css'

export default function Home() {
  return (
    <div className="home-wrapper">
      <Header />
      <main className="home-container">
        <div className="hero-content">
          <p className="hero-tagline">WELCOME TO FITWAVE STUDIO</p>
          <h1 className="hero-heading">Train Smarter, Live Stronger</h1>
          <p className="hero-description">
            Join expert-led group classes, high-energy workouts, and
            personalized training programs designed to help you achieve your
            fitness goals.
          </p>
          <div className="hero-actions">
            <Link href="/classes" className="btn-primary">
              Explore Classes
            </Link>
            <Link href="/membership" className="btn-secondary">
              View Membership
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}