// Intermediário "tocando agora" da rádio Rock Antenne · Heavy Metal
// Roda grátis no Cloudflare Workers. Ele consulta a Rock Antenne e devolve
// só a banda, a música e a capa, liberado para o seu site ler.

const ORIGEM = 'https://www.rockantenne.de/api/metadata/now';
const CANAL = 'heavy-metal';

export default {
  async fetch(request) {
    const cabecalhos = {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': '*',          // pode trocar por 'https://viktor2555.github.io'
      'cache-control': 'public, max-age=15'
    };
    try {
      const r = await fetch(ORIGEM, { cf: { cacheTtl: 15, cacheEverything: true } });
      const j = await r.json();
      const c = (j.data || []).find(x => x.mountpoint === CANAL) || {};
      const capa = c.cover ? `${c.cover.baseurl}300x300/${c.cover.filename}.jpg` : null;
      return new Response(JSON.stringify({
        artist: c.artist || null,
        title: c.title || null,
        cover: capa,
        start: c.starttime || null
      }), { headers: cabecalhos });
    } catch (e) {
      return new Response(JSON.stringify({ artist: null, erro: 'indisponível' }), { status: 502, headers: cabecalhos });
    }
  }
};
