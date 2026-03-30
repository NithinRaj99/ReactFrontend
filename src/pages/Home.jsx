import { Link } from 'react-router-dom'

export default function Home() {
  return (
  <section className="hero">
      <h1>
        Learn <span>Modern Tech</span><br />The Right Way
      </h1>
      <p>Premium developer courses with real-world focus</p>

      <Link to="/courses" className="glass btn">
        Browse Courses
      </Link>
    </section>
  )
}