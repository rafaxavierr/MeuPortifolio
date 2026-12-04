import { projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  return (
    <section id="projetos" className="section projetos">
      <div className="container">
        <div className="projetos-head">
          <div>
            <p className="section-eyebrow">Meus projetos</p>
            <h2 className="section-title">Projetos em destaque</h2>
          </div>
        </div>

        <div className="projetos-grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} projeto={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
