// Rola suavemente até uma seção da página pelo id (ex.: 'projetos').
// Usado no lugar de links de âncora (#secao), que entrariam em conflito
// com o roteamento por hash (HashRouter) usado para o GitHub Pages.
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
