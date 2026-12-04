import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { HiOutlineMail } from 'react-icons/hi'
import { profile } from '../data/profile.js'

export default function Contact() {
  return (
    <section id="contato" className="section contato">
      <div className="container">
        <p className="section-eyebrow">Contato</p>
        <h2 className="section-title">Vamos conversar?</h2>
        <p className="contato-text">
          Estou sempre aberta a novas oportunidades, projetos e conexões na área
          de tecnologia.
        </p>

        <div className="social-row contato-social">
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

        <p className="contato-email" style={{ marginBottom: '6px' }}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p className="contato-email" style={{ color: 'var(--salmao-forte)' }}>
          (11) 94551-7793
        </p>

        <a
          href="https://wa.me/5511945517793"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Enviar uma mensagem
        </a>
      </div>
    </section>
  )
}
