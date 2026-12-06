// Ânimo · notificações (Dabar Studio)
import { createClient } from "jsr:@supabase/supabase-js@2";
function secretKey() {
  const k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"); if (k) return k;
  try { const j = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}"); return j.default ?? Object.values(j)[0]; } catch { return ""; }
}
const db = createClient(Deno.env.get("SUPABASE_URL")!, secretKey() as string, { auth: { persistSession: false } });
const QUOTES: string[] = ["Tudo posso naquele que me fortalece. — Filipenses 4:13", "Entregue o seu caminho ao Senhor; confie nele, e ele agirá. — Salmos 37:5", "Os que esperam no Senhor renovam as suas forças. — Isaías 40:31", "Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho. — Salmos 119:105", "Busquem em primeiro lugar o Reino de Deus e a sua justiça, e todas essas coisas lhes serão acrescentadas. — Mateus 6:33", "Este é o dia que o Senhor fez; alegremo-nos nele. — Salmos 118:24", "Fé não é saber o caminho inteiro. É dar o próximo passo segurando a mão certa.", "Deus não chamou você para ser perfeito. Chamou para ser fiel.", "Antes de abrir o celular, abra o coração. O dia começa melhor de joelhos.", "Quem planta na Palavra colhe firmeza no dia mau.", "Disciplina é escolher entre o que você quer agora e o que você mais quer.", "Ninguém vê o treino das cinco da manhã. Todo mundo vê o resultado.", "Motivação faz você começar. Hábito faz você continuar.", "Feito é melhor que perfeito, e constante é melhor que intenso.", "Vá ter com a formiga, ó preguiçoso; observe os caminhos dela e seja sábio. — Provérbios 6:6", "A jornada de mil léguas começa com um passo. — Lao-Tsé", "Arrume a cama, beba água, faça a primeira tarefa difícil. Pronto: o dia já é seu.", "Não negocie com a preguiça. Ela sempre ganha a discussão.", "O seu futuro está escondido na sua rotina.", "Quem é fiel no pouco também é fiel no muito. — Lucas 16:10", "Tudo o que fizerem, façam de todo o coração, como para o Senhor. — Colossenses 3:23", "Consagre ao Senhor tudo o que você faz, e os seus planos serão bem-sucedidos. — Provérbios 16:3", "Cliente bem atendido volta. Cliente encantado traz outro.", "Ninguém lembra das horas que você trabalhou. Lembram do problema que você resolveu.", "Comece pequeno, mas comece certo.", "Produto bom se vende uma vez. Confiança se vende a vida toda.", "Seu nome é a sua marca mais valiosa. Cuide dele em cada entrega.", "A porteira não abre sozinha: alguém tem que levantar cedo.", "Trabalhe em silêncio e deixe o resultado fazer barulho.", "Quem planeja a colheita não reclama do plantio.", "Eu e a minha casa serviremos ao Senhor. — Josué 24:15", "Sucesso que custa a família é prejuízo com outro nome.", "Desligue a tela. Quem está do seu lado não volta a ter essa idade.", "Casamento forte não é o que nunca briga. É o que sempre volta a conversar.", "O melhor presente que você pode dar é a sua presença.", "Lar não é onde tudo é perfeito, é onde todos são bem-vindos.", "Uma refeição à mesa vale mais que cem mensagens no grupo.", "Ele fará que o coração dos pais se volte para os filhos, e o coração dos filhos para os pais. — Malaquias 4:6", "Ensine a criança no caminho em que deve andar, e mesmo quando for idoso não se desviará dele. — Provérbios 22:6", "Os filhos são herança do Senhor. — Salmos 127:3", "Seu filho vai esquecer muito do que você disse. Nunca vai esquecer como você o fez sentir.", "Pai presente não é o que tem tempo sobrando. É o que separa tempo.", "Legado não é o que você deixa para seus filhos, é o que você deixa neles.", "Os filhos aprendem mais com o seu exemplo do que com os seus conselhos.", "Ser pai é plantar uma árvore cuja sombra talvez você nem veja.", "Seja forte e corajoso! Não tenha medo nem desanime, pois o Senhor, o seu Deus, estará com você por onde você andar. — Josué 1:9", "Não é porque as coisas são difíceis que não ousamos; é porque não ousamos que elas são difíceis. — Sêneca", "O que fica no caminho torna-se o caminho. — Marco Aurélio", "Coragem não é ausência de medo. É ir com medo mesmo.", "O medo grita. A fé caminha.", "Faça hoje aquilo que você de daqui a um ano vai agradecer.", "Você não precisa ver a escada toda. Só o primeiro degrau.", "Cair faz parte. Ficar no chão é escolha.", "Deem graças em todas as circunstâncias. — 1 Tessalonicenses 5:18", "O choro pode durar uma noite, mas a alegria vem pela manhã. — Salmos 30:5", "Gratidão transforma o que temos em suficiente.", "Antes de pedir mais, agradeça pelo que já chegou.", "Alguém está orando hoje pelo que você já tem.", "O dia simples também é presente. Desembrulhe com calma.", "Agradeça pela chuva: é ela que enche o açude.", "Contar bênçãos é a melhor matemática do dia.", "Os planos bem elaborados levam à fartura; mas o apressado sempre acaba na miséria. — Provérbios 21:5", "Quem ajunta aos poucos terá cada vez mais. — Provérbios 13:11", "Gaste menos do que ganha. O resto é detalhe.", "Dinheiro é bom servo e péssimo patrão.", "Primeiro pague a você mesmo: separe a reserva antes das contas.", "Juros compostos premiam quem tem paciência e punem quem tem pressa.", "Orçamento não é prisão. É o mapa que mostra para onde o seu dinheiro está indo.", "Compra parcelada é o futuro trabalhando para pagar o passado.", "Pergunte antes de comprar: eu preciso ou eu só quero agora?", "Seu corpo ouve tudo o que sua mente diz. Fale coisas boas.", "O treino que você não quer fazer é o que mais vai mudar você.", "Suor hoje, saúde amanhã.", "Não espere a segunda-feira. O corpo não sabe que dia é.", "Acaso não sabem que o corpo de vocês é santuário do Espírito Santo? — 1 Coríntios 6:19", "Cansado é diferente de acabado. Mais uma série.", "Dormir bem também é treinar.", "Comparar o seu começo com o meio de alguém só rouba a sua força.", "Não andem ansiosos por coisa alguma. — Filipenses 4:6", "Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso. — Mateus 11:28", "Não são as coisas que nos perturbam, mas a opinião que temos sobre elas. — Epicteto", "Respire. Isso também vai passar.", "Você não precisa resolver a vida inteira hoje. Só o dia de hoje.", "Preocupação é pagar juros de uma dívida que talvez nunca exista.", "Entregue o que não depende de você. Faça bem o que depende.", "A calma é uma decisão antes de ser um sentimento.", "Você não é o seu pior dia.", "Pare de pedir desculpas por crescer.", "Eu te louvo porque me fizeste de modo especial e admirável. — Salmos 139:14", "Cuide de você como cuidaria de alguém que você ama.", "Comparação é ladra de alegria. Olhe para o seu caminho.", "Seu valor não cabe no número de curtidas.", "Você não precisa da aprovação de todos. Precisa ser fiel ao que é certo.", "Fale consigo mesmo com a paciência que teria com um amigo.", "Antes de formá-lo no ventre eu o escolhi. — Jeremias 1:5", "O amor é paciente, o amor é bondoso. — 1 Coríntios 13:4", "Escute para entender, não para responder.", "Relacionamento bom não é sorte. É manutenção.", "Perdoar não muda o passado, mas muda o futuro.", "Aquele que anda com os sábios será cada vez mais sábio. — Provérbios 13:20", "Diga hoje o que você deixaria para dizer depois.", "Amigo de verdade aparece no ano em que a safra quebra.", "Respeito é o alicerce. Carinho é o telhado.", "Esqueçam o que se foi; não vivam no passado. Vejam, estou fazendo uma coisa nova! — Isaías 43:18-19", "Recomeçar não é voltar ao zero. É voltar com experiência.", "Toda manhã é uma nova chance de fazer diferente.", "As misericórdias do Senhor se renovam a cada manhã. — Lamentações 3:22-23", "Seu capítulo atual não é o livro inteiro.", "Terra que descansa produz melhor na próxima safra.", "Errou? Aprenda, ajuste e plante de novo.", "O fim de uma estação é o começo de outra.", "Liderar é servir primeiro.", "Quem quiser tornar-se importante entre vocês deverá ser servo. — Mateus 20:26", "Exemplo não é só uma forma de liderar. É a principal.", "Elogie em público, corrija em particular.", "Um bom líder assume a culpa e divide os méritos.", "Equipe que entende o porquê trabalha melhor no como.", "Decisão adiada também é decisão.", "Sem diretriz a nação cai; o que a salva é ter muitos conselheiros. — Provérbios 11:14", "Eu sou capaz de fazer coisas difíceis.", "Hoje eu escolho a gratidão e não a reclamação.", "Sou amado por Deus, e isso não depende do meu desempenho.", "Eu termino o que começo.", "Minha família é minha prioridade e meu propósito.", "Eu cuido do meu corpo, da minha mente e do meu tempo.", "Eu tenho o que preciso para dar o próximo passo.", "Não estou atrasado. Estou no meu tempo.", "Sucesso é a soma de pequenos esforços repetidos dia após dia.", "Não confunda movimento com progresso.", "Sucesso de verdade é chegar lá sem perder quem você é.", "Quem quer arruma um jeito. Quem não quer arruma uma desculpa.", "Comemore as pequenas vitórias. Elas pagam as grandes.", "Os planos fracassam por falta de conselho, mas são bem-sucedidos quando há muitos conselheiros. — Provérbios 15:22", "Resultado é consequência. Cuide do processo.", "Eu sei os planos que tenho para vocês: planos de fazê-los prosperar e não de causar dano, planos de dar a vocês esperança e um futuro. — Jeremias 29:11", "Depois da seca, sempre vem a chuva.", "Ainda não acabou. Deus escreve a última linha.", "Sabemos que Deus age em todas as coisas para o bem daqueles que o amam. — Romanos 8:28", "Amanhã pode ser o dia em que tudo começa a dar certo.", "Temos esta esperança como âncora da alma, firme e segura. — Hebreus 6:19", "Plante hoje, mesmo sem ver a colheita. A semente sabe o caminho.", "Quem corre atrás de dois coelhos não pega nenhum. — Provérbio popular", "Diga não ao que é bom para dizer sim ao que é essencial.", "Uma coisa de cada vez, bem feita.", "Celular longe, meta perto.", "Olhe sempre para a frente, mantenha o olhar fixo no que está adiante. — Provérbios 4:25", "Foco não é fazer mais. É fazer o que importa.", "A distração cobra juros altos.", "Não nos cansemos de fazer o bem, pois no tempo próprio colheremos, se não desanimarmos. — Gálatas 6:9", "Água mole em pedra dura tanto bate até que fura. — Provérbio popular", "Quase desistir faz parte. Desistir, não.", "Combati o bom combate, terminei a corrida, guardei a fé. — 2 Timóteo 4:7", "Devagar também é velocidade.", "Quem persevera colhe o que o apressado deixou no pé.", "Cada não que você ouve deixa você mais perto do sim.", "O temor do Senhor é o princípio da sabedoria. — Provérbios 9:10", "Se algum de vocês tem falta de sabedoria, peça-a a Deus, que a todos dá livremente. — Tiago 1:5", "Pense duas vezes, fale uma.", "Quem sabe ouvir aprende com o erro dos outros.", "Sábio não é quem sabe tudo, é quem sabe perguntar.", "Até o insensato passa por sábio, se ficar quieto. — Provérbios 17:28", "Conhecimento se acumula; sabedoria se pratica.", "Assim, eles já não são dois, mas sim uma só carne. — Mateus 19:6", "Um cordão de três dobras não se rompe com facilidade. — Eclesiastes 4:12", "Casamento é escolher a mesma pessoa todos os dias.", "Namore sua esposa. Conquista também precisa de manutenção.", "Não deixem que o sol se ponha enquanto vocês ainda estiverem irados. — Efésios 4:26", "Amor é verbo: aparece na louça lavada e no café pronto.", "Casal que ora junto resiste junto.", "O Senhor está perto dos que têm o coração quebrantado. — Salmos 34:18", "Dias difíceis passam. O que você aprende neles fica.", "Tudo bem não estar bem. Só não fique sozinho.", "Chorar não é fraqueza. É a alma regando o que vai crescer.", "Mesmo quando eu andar por um vale de trevas e morte, não temerei perigo algum, pois tu estás comigo. — Salmos 23:4", "Hoje, só respire e dê o próximo passo.", "Tempestade também rega a terra.", "Empreender é resolver o problema dos outros e ser pago por isso.", "Venda primeiro, aperfeiçoe depois.", "Caixa é rei. Lucro no papel não paga boleto.", "Separe o dinheiro da empresa do dinheiro de casa.", "Cliente não compra produto. Compra solução e confiança.", "O preguiçoso deseja e nada consegue, mas os desejos do diligente são amplamente satisfeitos. — Provérbios 13:4", "Errar rápido e barato também é avançar.", "Aqueles que semeiam com lágrimas, com cantos de alegria colherão. — Salmos 126:5", "O campo não tem pressa, mas também não perdoa atraso.", "Enquanto durar a terra, plantio e colheita jamais cessarão. — Gênesis 8:22", "Cuide da terra, que ela cuida de você.", "Safra boa começa na análise de solo.", "Produtor que anota tem lucro. O que não anota tem palpite.", "Chuva não se controla. Preparo, sim.", "Estudar hoje é ganhar tempo amanhã.", "Ninguém tira de você o que você aprendeu.", "Meia hora por dia vira um livro por mês.", "Dedique à disciplina o seu coração, e os seus ouvidos às palavras que dão conhecimento. — Provérbios 23:12", "Você não precisa ser o mais inteligente da sala. Precisa ser o mais constante.", "Errou na prova? Ótimo: agora você sabe o que estudar.", "O diploma abre a porta. A dedicação mantém você na sala.", "Orem continuamente. — 1 Tessalonicenses 5:17", "Clame a mim e eu responderei e direi a você coisas grandiosas e insondáveis. — Jeremias 33:3", "Antes de falar com as pessoas, fale com Deus.", "Oração não muda só as coisas. Muda quem ora.", "Quando não souber o que dizer, diga apenas: estou aqui, Senhor.", "Peçam, e lhes será dado; busquem, e encontrarão; batam, e a porta lhes será aberta. — Mateus 7:7", "Joelho no chão, cabeça erguida.", "Você não nasceu por acaso. Nasceu com propósito.", "Somos criação de Deus realizada em Cristo Jesus para fazermos boas obras. — Efésios 2:10", "Propósito é onde o seu talento encontra a necessidade de alguém.", "Viva de um jeito que a sua história inspire os seus netos.", "O que você faz quando ninguém está olhando diz quem você é.", "Ganhar dinheiro é meta. Servir pessoas é propósito.", "Descubra o seu porquê, e o como aparece."];
const APP = "https://dabarstudio.github.io/animo/";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const te = new TextEncoder();
const b64u = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const cat = (...a: Uint8Array[]) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };

async function cfg(k: string) { const { data } = await db.from("animo_cfg").select("v").eq("k", k).maybeSingle(); return data?.v ?? null; }
async function vapid() {
  let v = await cfg("vapid");
  if (!v) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    const pub = b64u(await crypto.subtle.exportKey("raw", kp.publicKey));
    v = JSON.stringify({ jwk, pub });
    await db.from("animo_cfg").upsert({ k: "vapid", v });
  }
  return JSON.parse(v) as { jwk: JsonWebKey; pub: string };
}
async function hkdf(salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, len: number) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, k, len * 8));
}
async function encrypt(p256dh: string, auth: string, payload: string) {
  const ua = fromB64u(p256dh), sec = fromB64u(auth);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(sec, shared, cat(te.encode("WebPush: info\0"), ua, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, te.encode("Content-Encoding: nonce\0"), 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, cat(te.encode(payload), new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);
  return cat(salt, rs, new Uint8Array([65]), asPub, ct);
}
async function jwt(aud: string, v: { jwk: JsonWebKey }) {
  const h = b64u(te.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const p = b64u(te.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: APP })));
  const k = await crypto.subtle.importKey("jwk", { ...v.jwk, key_ops: ["sign"] }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const s = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, te.encode(h + "." + p));
  return h + "." + p + "." + b64u(s);
}
async function push(sub: { endpoint: string; p256dh: string; auth: string }, body: string) {
  const v = await vapid();
  const u = new URL(sub.endpoint);
  const r = await fetch(sub.endpoint, { method: "POST", headers: { "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "43200", Urgency: "normal", Authorization: `vapid t=${await jwt(u.origin, v)}, k=${v.pub}` }, body: await encrypt(sub.p256dh, sub.auth, body) });
  if (r.status === 404 || r.status === 410) await db.from("animo_subs").delete().eq("endpoint", sub.endpoint);
  return r.status;
}
const pick = () => QUOTES[Math.floor(Math.random() * QUOTES.length)];
const msg = (t?: string) => JSON.stringify({ title: "Ânimo", body: t ?? pick(), url: APP });
const mins = (s: string) => { const [h, m] = s.split(":").map(Number); return h * 60 + (m || 0); };
function localNow(tz: string) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const g = (t: string) => f.find(x => x.type === t)!.value;
  return { day: `${g("year")}-${g("month")}-${g("day")}`, m: Number(g("hour")) * 60 + Number(g("minute")) };
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    if (req.method === "GET") return json({ key: (await vapid()).pub });
    const b = await req.json();
    if (b.mode === "sub") {
      const s = b.sub; if (!s?.endpoint?.startsWith("https://") || !s.keys?.p256dh || !s.keys?.auth) return json({ error: "inscrição inválida" }, 400);
      const n = Math.min(15, Math.max(1, Number(b.n) || 5));
      const { error } = await db.from("animo_subs").upsert({ endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth, n, a: String(b.a || "08:00").slice(0, 5), b: String(b.b || "21:00").slice(0, 5), tz: String(b.tz || "America/Sao_Paulo").slice(0, 60), updated_at: new Date().toISOString() });
      if (error) throw error; return json({ ok: true });
    }
    if (b.mode === "unsub") { await db.from("animo_subs").delete().eq("endpoint", String(b.endpoint || "")); return json({ ok: true }); }
    if (b.mode === "test") {
      const { data } = await db.from("animo_subs").select("*").eq("endpoint", String(b.endpoint || "")).maybeSingle();
      if (!data) return json({ error: "não inscrito" }, 404);
      return json({ status: await push(data, msg(b.text)) });
    }
    if (b.mode === "cron") {
      if (!b.secret || b.secret !== await cfg("cron")) return json({ error: "não autorizado" }, 401);
      const { data } = await db.from("animo_subs").select("*");
      let sent = 0;
      for (const s of data ?? []) {
        let tz = s.tz; try { new Intl.DateTimeFormat("en", { timeZone: tz }); } catch { tz = "America/Sao_Paulo"; }
        const now = localNow(tz), a = mins(s.a), z = Math.max(a, mins(s.b)), n = s.n;
        const slots = Array.from({ length: n }, (_, i) => n === 1 ? a : Math.round(a + (z - a) * i / (n - 1)));
        const due = slots.filter(x => x <= now.m && x > now.m - 15).pop();
        if (due === undefined) continue;
        const key = `${now.day}-${due}`; if (s.last_slot === key) continue;
        const st = await push(s, msg()); sent++;
        if (st < 400) await db.from("animo_subs").update({ last_slot: key }).eq("endpoint", s.endpoint);
      }
      return json({ ok: true, subs: data?.length ?? 0, sent });
    }
    return json({ error: "modo desconhecido" }, 400);
  } catch (e) { return json({ error: String((e as Error)?.message ?? e) }, 500); }
});
