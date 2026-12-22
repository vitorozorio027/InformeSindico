<script setup lang="ts">
import { S, whats, menu, atalhos, artigos, colunas, videos, edicoes, anuncios } from './data'
const drawer = ref(false), play = ref('')
// tenta os posts mais recentes do WordPress; se falhar, usa a lista fixa
const { data: posts } = await useAsyncData('posts', async () => {
  const r = await $fetch<any[]>(S + '/wp-json/wp/v2/posts?per_page=6&_embed', { timeout: 5000 })
  return r.map(p => ({ t: p.title.rendered, url: p.link, img: p._embedded?.['wp:featuredmedia']?.[0]?.source_url,
    d: new Date(p.date).toLocaleDateString('pt-BR') }))
}, { default: () => artigos })
const lista = computed(() => posts.value?.length ? posts.value : artigos)
</script>
<template>
<v-app>
  <v-app-bar height="76" flat border="b">
    <v-container class="d-flex align-center ga-3">
      <a href="#topo" class="d-flex align-center ga-3"><img src="/simbolo.png" alt="" height="52"><img src="/nome.png" alt="Informe Síndico" class="nome"></a>
      <v-spacer />
      <v-btn v-for="[t,h] in menu" :key="h" :href="h" variant="text" class="d-none d-lg-flex">{{ t }}</v-btn>
      <v-btn :href="S+'/anuncie/'" color="secondary" variant="flat" rounded="pill" class="d-none d-sm-flex">Anuncie</v-btn>
      <v-app-bar-nav-icon class="d-lg-none" aria-label="Abrir menu" @click="drawer=!drawer" />
    </v-container>
  </v-app-bar>
  <v-navigation-drawer v-model="drawer" location="right" temporary>
    <v-list><v-list-item v-for="[t,h] in menu" :key="h" :href="h" :title="t" @click="drawer=false" /><v-list-item :href="S+'/anuncie/'" title="Anuncie" /></v-list>
  </v-navigation-drawer>

  <v-main>
    <section id="topo" class="hero"><v-container><v-row align="center">
      <v-col cols="12" md="7" class="entra">
        <h1>A informação que o seu condomínio precisa</h1>
        <p class="lead">Notícias, artigos e fornecedores especializados para síndicos e administradoras.</p>
        <div class="d-flex flex-wrap ga-3">
          <v-btn :href="atalhos[0]![2]" target="_blank" color="secondary" size="x-large" rounded="pill">Ler a edição 142</v-btn>
          <v-btn :href="whats" target="_blank" variant="outlined" size="x-large" rounded="pill" prepend-icon="mdi-whatsapp">Falar no WhatsApp</v-btn>
        </div>
      </v-col>
      <v-col cols="12" md="5" class="sinal"><i v-for="n in 3" :key="n" :style="{animationDelay:n+'s'}" /><img src="/simbolo.png" alt=""></v-col>
    </v-row></v-container></section>

    <v-container class="atalhos"><v-row>
      <v-col v-for="[ic,t,u] in atalhos" :key="t" cols="6" md="3">
        <v-card :href="u" target="_blank" color="primary" class="pa-5 lift" height="100%"><v-icon :icon="ic" color="secondary" size="34" /><div class="mt-3 font-weight-bold">{{ t }}</div></v-card>
      </v-col>
    </v-row></v-container>

    <v-container id="artigos" tag="section" class="sec"><Reveal>
      <h2>Artigos recentes</h2>
      <v-row>
        <v-col v-for="(p,i) in lista" :key="p.url" cols="12" sm="6" :md="i<2?6:3">
          <a :href="p.url" target="_blank" class="art"><div class="img"><v-img :src="p.img" :aspect-ratio="1.95" cover /></div>
            <h3 v-html="p.t" /><small>{{ p.d }}</small></a>
        </v-col>
      </v-row>
      <h2 class="mt-14">Colunistas</h2>
      <v-list lines="two"><v-list-item v-for="[t,s] in colunas" :key="s" :href="`${S}/${s}/`" target="_blank" border="b" append-icon="mdi-arrow-top-right"><div class="py-3 text-h6">{{ t }}</div></v-list-item></v-list>
      <v-btn :href="S+'/artigos/'" variant="outlined" rounded="pill" class="mt-6">Ver todas as matérias</v-btn>
    </Reveal></v-container>

    <section id="videos" class="escuro sec"><v-container><Reveal>
      <h2>Quem atende condomínios, em vídeo</h2>
      <v-slide-group show-arrows>
        <v-slide-group-item v-for="[id,t,s] in videos" :key="id">
          <div class="video">
            <iframe v-if="play===id" :src="`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`" :title="t" allow="autoplay; encrypted-media" allowfullscreen />
            <button v-else :aria-label="'Assistir: '+t" :style="{backgroundImage:`url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`}" @click="play=id!"><v-icon icon="mdi-play-circle" size="64" /></button>
            <b>{{ t }}</b><div>{{ s }}</div>
          </div>
        </v-slide-group-item>
      </v-slide-group>
    </Reveal></v-container></section>

    <v-container id="edicoes" tag="section" class="sec"><Reveal>
      <h2>Edições anteriores</h2>
      <v-row><v-col v-for="e in edicoes" :key="e.n" cols="6" sm="4" md="2">
        <a :href="e.pdf" target="_blank" class="art"><v-img :src="e.capa" :alt="'Capa da edição '+e.n" class="lift rounded" /><small>Edição {{ e.n }}</small></a>
      </v-col></v-row>
    </Reveal></v-container>

    <v-container id="anunciantes" tag="section" class="sec pt-0"><Reveal>
      <h2>Anunciantes</h2>
      <v-row><v-col v-for="[t,img,u] in anuncios" :key="t" cols="12" sm="4"><a :href="u" target="_blank"><v-img :src="img" :alt="t" class="lift rounded-lg" /></a></v-col></v-row>
      <div class="chamada"><h2>Sua empresa atende condomínios?</h2><p>Anuncie para síndicos e administradoras.</p>
        <v-btn :href="S+'/anuncie/'" color="primary" size="large" rounded="pill">Quero anunciar</v-btn></div>
    </Reveal></v-container>
  </v-main>

  <v-footer id="contato" class="escuro py-12"><v-container><v-row>
    <v-col cols="12" md="6"><h2>Contato</h2><p>Informação de qualidade para uma gestão melhor do seu condomínio.</p></v-col>
    <v-col cols="12" md="6"><p>(27) 3291-7122<br><a :href="whats">(27) 9 9769-2977</a></p>
      <p><a href="mailto:pauta@informesindicoonline.com.br">pauta@informesindicoonline.com.br</a><br><a href="mailto:anuncios@informesindicoonline.com.br">anuncios@informesindicoonline.com.br</a></p>
      <v-btn v-for="[ic,u] in [['mdi-facebook','https://www.facebook.com/informesindicoonline'],['mdi-instagram','https://www.instagram.com/informesindico/'],['mdi-youtube','https://www.youtube.com/channel/UCPWEI655Lk3ihkDTFl7kqXw']]" :key="ic" :icon="ic" :aria-label="ic!.slice(4)" :href="u" target="_blank" variant="text" />
    </v-col>
  </v-row></v-container></v-footer>
</v-app>
</template>
<style>
html{scroll-behavior:smooth;scroll-padding-top:76px}
.v-application{font-family:Figtree,sans-serif}
h1,h2,h3{font-family:'League Spartan',sans-serif;line-height:1.05}
h1{font-size:clamp(2.7rem,6vw,4.8rem);color:#0B1950}
h2{font-size:clamp(1.9rem,4vw,2.8rem);margin-bottom:24px}
.nome{width:clamp(130px,20vw,200px)}
.hero{padding:56px 0 100px;background:#F1F4FB}
.lead{font-size:1.25rem;margin:20px 0 32px;max-width:34ch}
.entra{animation:entra .9s both}
@keyframes entra{from{opacity:0;transform:translateY(30px)}}
.sinal{position:relative;display:grid;place-items:center;min-height:400px;overflow:hidden}
.sinal img{height:340px;mix-blend-mode:multiply;z-index:1}
.sinal i{position:absolute;width:180px;height:180px;border:3px solid #FF5322;border-radius:50%;opacity:0;animation:onda 3s infinite}
@keyframes onda{0%{transform:scale(.6);opacity:.7}100%{transform:scale(2.4);opacity:0}}
.atalhos{margin-top:-60px;position:relative}
.sec{padding-top:80px;padding-bottom:80px}
.lift{transition:transform .3s}.lift:hover{transform:translateY(-6px)}
.art{color:#0B1950;text-decoration:none;display:block}.art h3{font-size:1.35rem;margin:14px 0 6px}
.art .img{overflow:hidden;border-radius:12px}.art .v-img__img{transition:transform .5s}.art:hover .v-img__img{transform:scale(1.07)}
.escuro{background:#0B1950!important;color:#fff!important}.escuro a{color:#fff}
.video{width:min(320px,75vw);margin-right:20px}
.video iframe,.video button{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;background-size:cover;background-position:center;color:#fff;margin-bottom:10px}
.chamada{margin-top:64px;background:#FF5322;color:#0B1950;border-radius:24px;padding:48px;text-align:center}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>
