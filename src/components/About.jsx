import { FaGraduationCap, FaLocationDot, FaHeart } from 'react-icons/fa6'
import { profile } from '../data/profile.js'
import { scrollToSection } from '../utils/scroll.js'

export default function About() {
  const { formacao, local, interesses } = profile.destaques
  return (
    <section id="sobre" className="section sobre">
      <div className="container">
        <p className="section-eyebrow">Sobre mim</p>
        <h2 className="section-title">Quem eu sou?</h2>

        <div className="sobre-grid">
          <div className="sobre-text">
            <p>{profile.sobre}</p>
            <a
              href="#projetos"
              className="btn btn-ghost"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('projetos')
              }}
            >
              Saiba mais sobre meu trabalho
            </a>
          </div>

          <div className="sobre-card">
            <div className="sobre-item">
              <span className="ico"><FaGraduationCap /></span>
              <span>{formacao}</span>
            </div>
            <div className="sobre-item">
              <span className="ico"><FaLocationDot /></span>
              <span>{local}</span>
            </div>
            <div className="sobre-item">
              <span className="ico"><FaHeart /></span>
              <span>Interesses: {interesses}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
