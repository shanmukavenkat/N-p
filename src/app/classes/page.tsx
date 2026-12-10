import Header from '../components/Header'
import './index.css'

const classesList = [
  {
    id: 1,
    name: 'Power Yoga',
    info: '60 mins | Beginner',
    description: 'Build flexibility and core strength with flowing yoga poses.',
  },
  {
    id: 2,
    name: 'HIIT Blast',
    info: '45 mins | Intermediate',
    description: 'Short bursts of intense exercise to burn calories fast.',
  },
  {
    id: 3,
    name: 'Strength Training',
    info: '50 mins | Advanced',
    description: 'Lift weights with proper form to build muscle and power.',
  },
  {
    id: 4,
    name: 'Zumba Dance',
    info: '40 mins | Beginner',
    description: 'A fun dance workout set to energetic Latin music.',
  },
]

export default function Classes() {
  return (
    <div className="classes-wrapper">
      <Header />
      <main className="classes-container">
        <h1 className="classes-heading">Our Classes</h1>
        <ul className="classes-grid">
          {classesList.map(eachClass => (
            <li key={eachClass.id} className="class-card">
              <h2 className="class-name">{eachClass.name}</h2>
              <p className="class-info">{eachClass.info}</p>
              <p className="class-description">{eachClass.description}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}