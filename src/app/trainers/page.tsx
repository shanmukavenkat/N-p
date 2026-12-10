import Header from '../components/Header'
import './index.css'

const trainersList = [
  {
    id: 1,
    name: 'Ananya Rao',
    specialization: 'Yoga & Mobility',
    experience: '6 years',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    specialization: 'Strength & Conditioning',
    experience: '8 years',
  },
  {
    id: 3,
    name: 'Meera Iyer',
    specialization: 'Dance Fitness',
    experience: '4 years',
  },
]

export default function Trainers() {
  return (
    <div className="trainers-wrapper">
      <Header />
      <main className="trainers-container">
        <h1 className="trainers-heading">Meet Our Trainers</h1>
        <ul className="trainers-grid">
          {trainersList.map(trainer => (
            <li key={trainer.id} className="trainer-card">
              <div className="trainer-avatar">{trainer.name[0]}</div>
              <h2 className="trainer-name">{trainer.name}</h2>
              <p className="trainer-specialization">{trainer.specialization}</p>
              <p className="trainer-experience">{trainer.experience}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}