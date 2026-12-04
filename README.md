# Portfólio · Rafaela Xavier

Portfólio profissional desenvolvido em **React + Vite**, com visual clean em tons de rosa.
Feito para apresentar projetos, habilidades e contatos.

---

## ▶️ Como rodar no VS Code (passo a passo)

1. **Abra a pasta** do projeto no VS Code.
2. Abra o terminal (menu `Terminal > Novo Terminal`).
3. Instale as dependências (só precisa na primeira vez):
   ```bash
   npm install
   ```
4. Rode o site localmente:
   ```bash
   npm run dev
   ```
5. O terminal vai mostrar um endereço como `http://localhost:5173`.
   Segure **Ctrl** e clique no link, ou copie no navegador.

> Pré-requisito: ter o **Node.js** instalado (versão 18 ou superior).
> Baixe em https://nodejs.org se ainda não tiver.

---

## ✏️ Onde editar as suas informações

Tudo que você precisa trocar está na pasta **`src/data/`** — não precisa mexer no resto:

| Arquivo | O que controla |
|---|---|
| `src/data/profile.js` | Seu nome, profissão, textos, e-mail, **LinkedIn e GitHub** |
| `src/data/projects.js` | Seus projetos: título, descrição, tags e **links** (projeto no ar e código) |
| `src/data/skills.js` | Lista de tecnologias/habilidades |

### Colocar os links dos seus trabalhos
Abra `src/data/projects.js`. Em cada projeto existem dois campos:
```js
liveUrl: '',   // link do projeto publicado (deixe '' se não tiver)
repoUrl: '',   // link do código no GitHub
```
Basta colar o link entre as aspas. Se `liveUrl` ficar vazio, o botão aparece como "Link em breve".

### Colocar a sua foto
1. Salve sua foto na pasta `public/` (ex.: `public/foto.jpg`).
2. Abra `src/components/Hero.jsx` e troque:
   ```js
   const fotoUrl = null
   ```
   por
   ```js
   const fotoUrl = './foto.jpg'
   ```

### Imagens dos projetos
Veja as instruções em `public/projetos/README.txt`.

---

## 🚀 Como publicar no GitHub Pages

### 1. Suba o projeto para o GitHub
Crie um repositório novo no GitHub e, no terminal do VS Code, rode:
```bash
git init
git add .
git commit -m "Primeiro commit do portfólio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

### 2. Ative o GitHub Pages
No repositório, vá em **Settings > Pages** e, em **Source**, escolha **GitHub Actions**.

Pronto! A cada `git push` na branch `main`, o site é publicado sozinho.
O endereço fica assim: `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`

> O projeto já está configurado (`vite.config.js` com `base: './'` e rotas por hash),
> então funciona tanto em `usuario.github.io/repositorio` quanto em domínio próprio,
> sem telas em branco nem erro 404.

---

## 🧱 Estrutura do projeto

```
portfolio-rafaela/
├─ public/              → arquivos estáticos (favicon, fotos, imagens)
│  └─ projetos/         → imagens dos projetos
├─ src/
│  ├─ components/       → Navbar, Hero, Sobre, Projetos, Habilidades, Contato, Footer
│  ├─ pages/            → Home e página de detalhe do projeto
│  ├─ data/             → ⭐ arquivos que você edita (profile, projects, skills)
│  └─ styles/           → index.css (cores e layout)
├─ .github/workflows/   → publicação automática no GitHub Pages
├─ index.html
├─ vite.config.js
└─ package.json
```

---

## 🎨 Paleta de cores

| Cor | Código |
|---|---|
| Rosa bebê | `#FDE7E7` |
| Rosa salmão | `#F7C8C8` |
| Rosa claro | `#FDF6F6` |
| Off-white | `#FEFEFE` |
| Cinza suave | `#6B6B6B` |

Tipografia: **Playfair Display** (títulos) e **Poppins** (textos).

---

*Delicadeza também é força* ♥
