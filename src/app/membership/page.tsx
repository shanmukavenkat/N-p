import Link from 'next/link'
import Header from '../components/Header'
import './index.css'

const membershipPlans = [
  {
    id: 1,
    name: 'Basic',
    price: '₹999 / month',
    features: ['Access to gym floor', '2 group classes per week'],
  },
  {
    id: 2,
    name: 'Standard',
    price: '₹1,799 / month',
    features: ['Access to gym floor', 'Unlimited group classes'],
  },
  {
    id: 3,
    name: 'Premium',
    price: '₹2,999 / month',
    features: ['Unlimited group classes', '4 personal training sessions'],
  },
]

export default function Membership() {
  return (
    <div className="membership-wrapper">
      <Header />
      <main className="membership-container">
        <h1 className="membership-heading">Membership Plans</h1>
        <ul className="plans-grid">
          {membershipPlans.map(plan => (
            <li key={plan.id} className="plan-card">
              <h2 className="plan-name">{plan.name}</h2>
              <p className="plan-price">{plan.price}</p>
              <ul className="plan-features-list">
                {plan.features.map(feature => (
                  <li key={feature} className="plan-feature-item">
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="back-link-wrapper">
          <Link href="/" className="back-home-link">
            Back to Home
          </Link>
        </div>
      </main>
    </div>
  )
}