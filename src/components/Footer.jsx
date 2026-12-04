import { profile } from '../data/profile.js'

export default function Footer() {
  const ano = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-logo">{profile.nome}</span>
        <span className="footer-copy">
          © {ano} {profile.nome}. Todos os direitos reservados.
        </span>
        <span className="footer-assinatura">{profile.assinatura} ♥</span>
      </div>
    </footer>
  )
}
