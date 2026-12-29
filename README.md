# Site Mariwo Educa

Site estático (HTML5 + CSS3 + JavaScript ES modules), sem build e sem dependências.

## Estrutura

```
index.html            HTML semântico (header, main, sections, footer, dialog)
css/
  main.css            entrada: ordem das camadas (@layer) e imports
  reset.css           reset mínimo
  tokens.css          cores, tipografia, espaçamento (light-dark() para tema claro/escuro)
  base.css            estilos globais (body, títulos, foco)
  components.css      container, seções, botões, vidro, cabeçalho, lightbox
  sections.css        estilos de cada seção + responsivo
  utilities.css       acessibilidade, animações, prefers-reduced-motion
js/
  main.js             ponto de entrada
  config.js           número do WhatsApp e mensagem
  modules/            um módulo por comportamento (field, sphere, leaders, bento…)
assets/               imagens (WebP) e ícones
```

## Rodar localmente

Módulos ES exigem HTTP (não funcionam abrindo o arquivo direto):

```
python3 -m http.server 8000
```

Abra http://localhost:8000.

## Configurar o WhatsApp

Edite `js/config.js` e preencha `WHATSAPP_NUMBER` (somente dígitos, com DDI e DDD, ex.: `"5571999999999"`).

## Publicar

Envie a pasta inteira para Vercel, Netlify, Cloudflare Pages ou qualquer hospedagem estática,
mantendo `index.html` na raiz. Depois aponte o domínio nas configurações da plataforma.

## Editar conteúdo

- Textos e links: `index.html`.
- Fotos das galerias: adicione `<li>` em `.field__source` (eventos) ou `.bento` (mídia).
- Cores e fontes: `css/tokens.css`.
