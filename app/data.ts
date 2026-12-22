export const S = 'https://informesindicoonline.com.br'
const U = S + '/wp-content/uploads'
export const whats = 'https://wa.me/5527997692977'
export const menu = [['Artigos','#artigos'],['Vídeos','#videos'],['Edições','#edicoes'],['Anunciantes','#anunciantes'],['Contato','#contato']]
export const atalhos = [
  ['mdi-newspaper-variant-outline','Edição 142',U+'/2026/08/INFORME-SINDICO-ONLINE-EDICAO-142.pdf'],
  ['mdi-account-group-outline','Cota Síndicos','https://cotasindicos.com.br/'],
  ['mdi-link-variant','Links úteis',S+'/links-uteis/'],
  ['mdi-lightbulb-on-outline','Sugerir pauta',S+'/sugestoes-de-pauta/']]
const a = (t:string,slug:string,img:string,d:string) => ({ t, url:`${S}/${slug}/`, img:`${U}/2026/08/${img}-450x231.jpg`, d })
export const artigos = [
  a('O que Vitória já viveu com a lei de inspeção predial','o-que-vitoria-ja-viveu-com-a-lei-de-inspecao-predial-e-o-que-isso-ensina-para-o-seu-condominio','inspecao-precial-vinius-locatelly-IA-FOTO','7 dez. 2026'),
  a('Redes sociais nos condomínios: comunicação que aproxima','redes-sociais-nos-condominios-comunicacao-que-aproxima-valoriza-e-fortalece-a-gestao','nucleo-verso-img-ARTIGO','5 dez. 2026'),
  a('Kid Play Unidunite revoluciona áreas de lazer no Espírito Santo','inovacao-e-seguranca-kid-play-unidunite-revoluciona-areas-de-lazer-no-espirito-santo','KID-PLAY-ARTIGO-img','3 dez. 2026'),
  a('Afeto com limites: o amor aos pets e a ordem condominial','afeto-com-limites-o-equilibrio-entre-o-amor-aos-pets-e-a-ordem-condominial','AFETO-ARTIGO','2 dez. 2026'),
  a('Fração ideal: o que significa ser proprietário em um condomínio','fracao-ideal-e-copropriedade-o-que-significa-ser-proprietario-em-um-condominio-edilicio','fracao-ideal-ARTIGO','1 dez. 2026'),
  a('O síndico do futuro e a inteligência artificial','o-sindico-do-futuro-como-a-inteligencia-artificial-esta-transformando-a-vida-em-condominio','lEO-NASCIMENTO-IA-FOTO','1 dez. 2026')]
export const colunas = [
  ['O impacto da gestão ambiental nos condomínios','do-lixo-a-responsabilidade-o-impacto-da-gestao-ambiental-nos-condominios'],
  ['Nova NR-1: riscos psicossociais e a responsabilidade do condomínio','nova-redacao-da-nr-1-gestao-dos-riscos-psicossociais-no-ambiente-de-trabalho-e-a-responsabilidade-solidaria-do-condominio'],
  ['Organização e prazos para a guarda de documentos','organizacao-e-prazos-para-a-guarda-de-documentos-na-gestao-condominial'],
  ['O fim do Airbnb nos condomínios?','o-fim-do-airbnb-nos-condominios-reforma-do-codigo-civil-acende-alerta']]
export const videos = [['nVGm1mTEBGI','Interplus','Provedor de internet'],['nCsSGmj4yks','Brasas Extintores','Combate a incêndio'],['EtJlPJxaEJY','ASG Cobranças','Garantidora condominial'],['HUNUcCk5GZE','Reciclar Engenharia','Fiscalização de obras'],['BuhtD_5gkKo','Vipseg','Segurança e tecnologia']]
export const edicoes = [
  [141,'2026/08/EDICAO-141-CORRETO.jpg','2026/07/JORNAL-INFORME-SINDICO-EDICAO-141.pdf'],
  [140,'2026/07/edicao-anterior-140-1.jpg','2026/04/JORNAL-EDICAO-140.pdf'],
  [139,'2026/04/edicao-anterior-139-.jpg','2025/12/JORNAL-INFORME-SINDICO-EDICAO-139.pdf'],
  [138,'2025/11/edicao-anterior-138.jpg','2025/08/JORNAL-EDICAO-138.pdf'],
  [137,'2025/08/edicao-anterior-137-correto.png','2025/08/JORNAL-COMPLETO-137.pdf'],
  [136,'2025/08/edicao-anterior-edicao136.jpg','2025/06/EDICAO-136.pdf']].map(([n,c,p])=>({n,capa:`${U}/${c}`,pdf:`${U}/${p}`}))
export const anuncios = [
  ['Eletrotintas',U+'/2026/06/BANNER-CORTESIA-1.jpeg','https://www.eletrotintas.com.br/pagina-inicial'],
  ['Kasanova',U+'/2023/09/banner-kasanova.png','https://wa.me/5527981239971'],
  ['Nillo Inox',U+'/2023/09/NILLO-INOX-21.jpg','https://www.nilloinox.com.br/']]
