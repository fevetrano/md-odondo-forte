# MD Odonto Forte — site institucional

React + Vite, com componentes do **React Bits** (em `src/components/reactbits/`).

## Rodar e publicar
```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # gera /dist para subir na hospedagem
```

## Fotos
As fotos ficam em `src/assets/fotos/` (já melhoradas: Real-ESRGAN x4, recorte e WebP).
Para trocar uma foto, substitua o arquivo mantendo o nome, ou edite `src/photos.js`.

## Onde editar
- Textos, tratamentos, avaliações, FAQ, telefone e endereço: `src/data.js`
- Cores e tipografia (tokens no topo): `src/styles.css`
- Seções: `src/components/Sections.jsx` · Header flutuante: `src/components/Header.jsx`

## Componentes React Bits usados
LightRays (fundo do hero), BlurText, RotatingText, FadeContent, AnimatedContent (entradas ao rolar),
SpotlightCard (cards de tratamento), StarBorder + Magnet (botão principal), CountUp, TiltedCard (foto do doutor),
ScrollVelocity (faixa em movimento), GradientText (nota 5,0), ShinyText (CTA final).
Licença React Bits: MIT + Commons Clause (`src/components/reactbits/LICENSE-react-bits.md`) — pode usar em sites de clientes,
não pode revender os componentes como produto.

## Rastreamento
O `index.html` mantém o Google Analytics (G-Z78HL2G6VE), Google Ads (conversão no clique do WhatsApp) e Microsoft Clarity
com os mesmos IDs do site atual. `npm run build:preview` gera um HTML único de prévia **sem** esses scripts.

## Publicar na Vercel (via GitHub)
1. Suba esta pasta para um repositório no GitHub (o `.gitignore` já deixa de fora `node_modules` e as pastas de build).
2. Na Vercel: **Add New → Project**, importe o repositório. Ela detecta Vite sozinha.
3. Escolha o build:
   - **Apresentação ao cliente** (mapa real, sem rastreamento, sem indexação):
     Build Command `npm run build:preview` · Output Directory `dist-preview`
   - **Site oficial** (com Analytics, Ads e Clarity):
     Build Command `npm run build` · Output Directory `dist` (padrão)
4. Cada `git push` gera um novo deploy automaticamente.
