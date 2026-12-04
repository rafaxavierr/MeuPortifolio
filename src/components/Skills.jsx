import { skills } from '../data/skills.js'

export default function Skills() {
  return (
    <section id="habilidades" className="section habilidades">
      <div className="container">
        <p className="section-eyebrow">Minhas habilidades</p>
        <h2 className="section-title">Tecnologias e ferramentas</h2>

        <div className="skills-grid">
          {skills.map(({ nome, Icon }) => (
            <div className="skill" key={nome}>
              <div className="skill-badge">
                <Icon />
              </div>
              <span>{nome}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
