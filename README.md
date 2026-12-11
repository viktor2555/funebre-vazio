# Fúnebre Vazio

Site de **invocações de black metal**: uma barra de busca que reúne, numa página só, ficha técnica, discografia, música para ouvir, vídeos, entrevistas, resenhas da imprensa e o acervo dos blogs **Liturgia Oculta** e **Fúnebre Vazio**.

Tudo roda no navegador, num único arquivo (`index.html`), sem servidor e sem banco de dados. Publica direto no **GitHub Pages**.

---

## O que o site faz

### Invocação (busca)
- **Bandas:** ficha técnica (país, origem, atividade, formação, ex-integrantes, gravadoras, temas líricos), discografia com capas, bandas parecidas, links (Metal Archives, Bandcamp, Spotify, Deezer etc.).
- **Estilos:** atalhos para Black, Pagan, Depressive, Post-Black, Ambient, Atmospheric, Raw, Heavy, Death, Doom, Thrash e Folk/Viking Metal, com as bandas mais conhecidas de cada um.
- **Temas:** termos que não são banda nem estilo (ex.: *possessão*, *magia do caos*) mostram os posts dos dois blogs.
- **Sugestões ao digitar** (só bandas de metal), tolera erro de digitação e falta de acento.
- Só aceita conteúdo do universo do metal.

### Ouça agora (música inteira sempre que possível)
Ordem das abas:
1. **SoundCloud** – faixas completas publicadas pela banda
2. **Internet Archive** – faixas completas de selos independentes (coleção *netlabels*)
3. **Spotify** – completas para quem está logado
4. **Deezer** – prévias de 30 s (último recurso)

### Vídeos
- Vídeos dos posts dos blogs e do canal oficial da banda tocam sem chave.
- Com a chave da **YouTube Data API**, vídeos, entrevistas e álbuns completos de qualquer banda tocam na página.

### Blogs integrados (atualizam sozinhos)
- **Liturgia Oculta** – `liturgia-oculta.blogspot.com`
  - "Últimas do Liturgia Oculta" (4 posts mais recentes) logo abaixo da busca
  - Resenhas, fichas e entrevistas na página de cada banda
- **Fúnebre Vazio** – `funebrevazio.blogspot.com`
  - "Grimório" com 4 textos sorteados a cada visita (botão *Revelar outros*)
- Os posts abrem num **leitor dentro do site**, com arte de fundo. Imagens que não carregam são ocultadas.

### Rodapé
- **Alimente sua Alma** – carrossel de notícias de black metal (Angry Metal Guy, Decibel, Toilet ov Hell, This Is Black Metal, Mystification Zine, The Headbanging Moose; No Clean Singing e Blabbermouth filtrados).
- **Eternal Underground** – blogs que o Liturgia Oculta segue, com a última postagem de cada um.

### Rádio
Faixa fixa no topo com a **Rock Antenne · Heavy Metal** (ao vivo, só toca no play), mostrando capa, banda e música atual. Clicar na banda faz a invocação dela.

---

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site inteiro (HTML, CSS, JavaScript, logotipo e artes de fundo embutidos) |
| `radio-worker.js` | Intermediário do "tocando agora" da rádio, para o Cloudflare Workers |
| `README.md` | Este arquivo |

---

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `viktor2555/funebre-vazio`) e envie o `index.html`.
2. No repositório: **Settings → Pages → Branch: main / (root) → Save**.
3. Em alguns minutos o site fica em `https://viktor2555.github.io/funebre-vazio/`.

> Abrindo o `index.html` direto do computador (`C:/...`), quase tudo funciona, mas os vídeos do YouTube mostram **Erro 153**. Publicado (ou num servidor local), eles tocam normalmente.
>
> Servidor local para testes: na pasta do arquivo, `python -m http.server 8000` e abra `http://localhost:8000`.

---

## Configurações (no início do `<script>` do `index.html`)

| Constante | O que é |
|---|---|
| `YOUTUBE_API_KEY` | Chave da YouTube Data API v3 (opcional). Sem ela, os vídeos viram atalhos para o YouTube. Restrinja a chave a `viktor2555.github.io/*` no Google Cloud. Cota grátis: ~50 bandas pesquisadas por dia. |
| `RADIO_INFO_URL` | Endereço do Worker do "tocando agora" (`https://radio-funebre.nocturnal-abysmus.workers.dev`). Vazio = rádio sem nome da banda. |
| `ESTILOS` | Lista dos atalhos de estilo abaixo da busca. |
| `FEEDS` | Fontes do carrossel de notícias. |
| `IMPRENSA` | Sites onde o site procura resenhas e entrevistas sobre cada banda. |
| `BLOG` / `FUNEBRE` | Endereços dos dois blogs integrados. |
| `REFERENCIAS` | Blogs da seção *Eternal Underground*. |

### Worker da rádio (Cloudflare)
1. **dash.cloudflare.com → Workers & Pages → Create application → Start with Hello World!**
2. Nome: `radio-funebre` → **Deploy** → **Edit code**
3. Cole o conteúdo de `radio-worker.js` → **Deploy**
4. Teste abrindo o endereço do Worker: deve aparecer `{"artist": ..., "title": ...}`

Plano gratuito: 100 mil consultas por dia.

---

## Como alimentar o site com mais bandas

O jeito mais simples é **publicar no Liturgia Oculta**. Um post com o nome da banda no título já faz o site reconhecer a banda, mesmo que nenhuma outra fonte a conheça. Para a ficha sair completa, use no texto:

```
Banda: Nome da Banda
Gênero: Raw Black Metal
País: Brasil
Gravadora: Nome do selo
Temas líricos: Morte, Ocultismo
```

Vídeos do YouTube (incorporados ou link simples) e players do Bandcamp no post também aparecem no site. Posts novos entram sozinhos; o Blogger pode levar alguns minutos para liberá-los.

Também dá para cadastrar bandas no **MusicBrainz** (gratuito, aberto a todos): o que for cadastrado lá passa a aparecer no site.

---

## Fontes de dados

| Fonte | Uso |
|---|---|
| MusicBrainz | bandas, gêneros, formação, discografia, links |
| Cover Art Archive | capas da discografia |
| Wikidata | confirmação via Metal Archives, canal oficial, bandas de cada estilo |
| Wikipédia / DuckDuckGo | descrições e dados complementares |
| Deezer | confirmação de gênero, prévias, discografia reserva, bandas parecidas |
| Spotify / SoundCloud | players oficiais |
| Internet Archive (netlabels) | faixas completas de selos independentes |
| YouTube | vídeos (com ou sem chave) |
| rss2json | leitura dos feeds de notícias |
| Blogger (feeds públicos) | Liturgia Oculta, Fúnebre Vazio e blogs de referência |
| Rock Antenne | rádio ao vivo e "tocando agora" (via Worker) |

---

## Regras de conteúdo

- **Sem downloads:** links de sites de arquivo (Mediafire, Mega, 4shared, torrents etc.) e linhas de "MP3 / kbps / tamanho" são removidos dos posts antes de aparecerem no site. Blogs de download não são integrados.
- **Sem NSBM:** bandas, vídeos, posts e termos ligados ao NSBM (black metal nacional-socialista) são filtrados.
- O Internet Archive é usado só na coleção de selos independentes, porque fora dela há cópias de álbuns comerciais com licença marcada errado.

---

## Limitações conhecidas

- O MusicBrainz recusa consultas muito seguidas (erro 503). O site espera, tenta de novo e, se preciso, usa Deezer, Wikidata e os blogs.
- Bandas que não estão em nenhuma das fontes (demos muito obscuras, bandas recém-criadas) só aparecem se houver post nos blogs.
- O Metal Archives bloqueia consultas automáticas; o site só cria links para ele.
- Fontes externas podem mudar ou sair do ar; quando uma falha, as outras seguem funcionando.

---

Fúnebre Vazio · com o acervo do [Liturgia Oculta](https://liturgia-oculta.blogspot.com/) e do [Fúnebre Vazio](https://funebrevazio.blogspot.com/).
