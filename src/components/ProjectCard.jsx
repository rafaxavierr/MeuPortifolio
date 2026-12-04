import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

export default function ProjectCard({ projeto }) {
  return (
    <article className="card">
      <div className="card-thumb">
        {projeto.imagem ? (
          <img src={projeto.imagem} alt={projeto.titulo} />
        ) : (
          <span>{projeto.titulo.charAt(0)}</span>
        )}
      </div>
      <div className="card-body">
        <h3>{projeto.titulo}</h3>
        <p>{projeto.resumo}</p>
        <div className="tags">
          {projeto.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
        <Link to={`/projeto/${projeto.id}`} className="card-link">
          Ver projeto <FiArrowRight />
        </Link>
      </div>
    </article>
  )
}
