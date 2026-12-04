import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { FaHeart } from 'react-icons/fa6'
import { profile } from '../data/profile.js'
import { scrollToSection } from '../utils/scroll.js'

const fotoUrl = './perfil.jpg'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow">Olá, eu sou</p>
          <h1>{profile.nome}</h1>
          <p className="hero-sub">{profile.profissao}</p>
          <p className="hero-text">{profile.apresentacao}</p>

          <div className="hero-actions">
            <a
              href="#projetos"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('projetos')
              }}
            >
              Ver meus projetos
            </a>
            <a
              href="#contato"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('contato')
              }}
            >
              Falar comigo
            </a>
          </div>

          <div className="social-row">
            <a
              className="social-icon"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              className="social-icon"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              className="social-icon"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rafaelaxaviereu@gmail.com"
              target="_blank"
              rel="noreferrer"
              aria-label="E-mail"
            >
              <HiOutlineMail />
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <FaHeart className="heart-deco h1" />
          <FaHeart className="heart-deco h2" />
          {fotoUrl ? (
            <img className="hero-photo" src={fotoUrl} alt={profile.nome} />
          ) : (
            <div
              className="hero-photo placeholder"
              aria-label="Espaço para a sua foto"
            >
              {profile.nome.charAt(0)}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
