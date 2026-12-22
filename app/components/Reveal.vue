<script setup lang="ts">
const el = ref<HTMLElement>(); let io: IntersectionObserver
onMounted(() => {
  const n = el.value!
  if (n.getBoundingClientRect().top < innerHeight) return
  n.classList.add('wait')
  io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { n.classList.remove('wait'); io.disconnect() } }, { threshold: .1 })
  io.observe(n)
})
onBeforeUnmount(() => io?.disconnect())
</script>
<template><div ref="el" class="reveal"><slot /></div></template>
<style>.reveal{transition:opacity .7s,transform .7s}.reveal.wait{opacity:0;transform:translateY(28px)}</style>
