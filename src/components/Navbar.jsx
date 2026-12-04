import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import { profile } from '../data/profile.js'
import { scrollToSection } from '../utils/scroll.js'

const links = [
  { label: 'Início', to: 'inicio' },
  { label: 'Sobre mim', to: 'sobre' },
  { label: 'Projetos', to: 'projetos' },
  { label: 'Habilidades', to: 'habilidades' },
  { label: 'Contato', to: 'contato' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const naHome = pathname === '/'

  // Rola até a seção. Se estiver numa página de projeto, primeiro volta
  // para a Home e, em seguida, rola até a seção desejada.
  const irParaSecao = (e, to) => {
    e.preventDefault()
    setOpen(false)
    if (naHome) {
      scrollToSection(to)
    } else {
      navigate('/')
      setTimeout(() => scrollToSection(to), 90)
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          {profile.nome}
        </Link>

        <nav>
          <ul className={`nav-links ${open ? 'open' : ''}`}>
            {links.map((l) => (
              <li key={l.to}>
                <a href={`#${l.to}`} onClick={(e) => irParaSecao(e, l.to)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
