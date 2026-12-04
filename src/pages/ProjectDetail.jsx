import { useParams, useNavigate } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink, FiCheck } from 'react-icons/fi'
import { projects } from '../data/projects.js'
import { scrollToSection } from '../utils/scroll.js'

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const projeto = projects.find((p) => p.id === id)

  // Volta para a Home e rola até a seção de projetos.
  const voltarParaProjetos = (e) => {
    e.preventDefault()
    navigate('/')
    setTimeout(() => scrollToSection('projetos'), 90)
  }

  if (!projeto) {
    return (
      <section className="projeto-page">
        <div className="container">
          <a href="#projetos" className="voltar" onClick={voltarParaProjetos}>
            <FiArrowLeft /> Voltar para projetos
          </a>
          <h1>Projeto não encontrado</h1>
          <p className="aviso-link">
            O projeto que você procura não existe mais ou o link está incorreto.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="projeto-page">
      <div className="container">
        <a href="#projetos" className="voltar" onClick={voltarParaProjetos}>
          <FiArrowLeft /> Voltar para projetos
        </a>

        {/* Topo: título + capa */}
        <div className="projeto-hero">
          <div>
            <h1>{projeto.titulo}</h1>
            <p className="resumo">{projeto.resumo}</p>
            <div className="tags">
              {projeto.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="projeto-cover">
            {projeto.imagem ? (
              <img src={projeto.imagem} alt={projeto.titulo} />
            ) : (
              <span>{projeto.titulo.charAt(0)}</span>
            )}
          </div>
        </div>

        {/* Corpo: descrição + funcionalidades / lateral de tecnologias */}
        <div className="projeto-body">
          <div>
            <h2>Sobre o projeto</h2>
            <p>{projeto.descricao}</p>

            {projeto.funcionalidades?.length > 0 && (
              <>
                <h2>Funcionalidades</h2>
                <ul className="func-list">
                  {projeto.funcionalidades.map((f) => (
                    <li key={f}>
                      <FiCheck className="check" /> {f}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="projeto-actions">
              {projeto.liveUrl ? (
                <a
                  href={projeto.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Acessar projeto <FiExternalLink />
                </a>
              ) : (
                <span className="btn btn-primary" style={{ opacity: 0.55, cursor: 'default' }}>
                  Link em breve
                </span>
              )}

              {projeto.repoUrl && (
                <a
                  href={projeto.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <FaGithub /> Ver código no GitHub
                </a>
              )}
            </div>
          </div>

          <aside className="projeto-side">
            <h3>Tecnologias</h3>
            <div className="tags">
              {projeto.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </aside>
        </div>

        {/* Galeria de imagens do projeto */}
        {projeto.galeria?.length > 0 && (
          <div className="galeria">
            <h2>Imagens do projeto</h2>
            <div className="galeria-grid">
              {projeto.galeria.map((img, i) => (
                <div className="galeria-item" key={i}>
                  <img src={img} alt={`${projeto.titulo} ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
