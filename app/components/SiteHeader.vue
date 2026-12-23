<script setup lang="ts">
const { locale, t } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const { fetchPosts } = useLocalizedPosts()

const { data: posts } = await useAsyncData(
  () => `header-posts-${locale.value}`,
  () => fetchPosts(),
  { watch: [locale] },
)

const hasPosts = computed(() => (posts.value?.length ?? 0) > 0)
const isPostsRoute = computed(() => route.path.includes('/posts'))
const showBrand = computed(() => isPostsRoute.value)

const saveLocale = (code: 'en' | 'fr') => {
  if (import.meta.client) {
    try {
      localStorage.setItem('preferred-locale', code)
    } catch {}
  }
}
</script>

<template>
  <header class="site-header">
    <div class="shell header-inner">
      <NuxtLink v-if="showBrand" :to="localePath('/')" class="brand">Daniel Saadia</NuxtLink>
      <nav class="header-nav" :aria-label="t('nav.switchLabel')">
        <NuxtLink
          v-if="hasPosts"
          :to="localePath('/posts')"
          class="nav-link"
          :class="{ 'is-active': isPostsRoute }"
        >
          {{ t('nav.posts') }}
        </NuxtLink>
        <div class="locale-switch">
          <NuxtLink
            :to="switchLocalePath('en')"
            class="locale-btn"
            :class="{ 'is-active': locale === 'en' }"
            :aria-current="locale === 'en' ? 'true' : undefined"
            @click="saveLocale('en')"
          >
            EN
          </NuxtLink>
          <span class="locale-sep" aria-hidden="true">/</span>
          <NuxtLink
            :to="switchLocalePath('fr')"
            class="locale-btn"
            :class="{ 'is-active': locale === 'fr' }"
            :aria-current="locale === 'fr' ? 'true' : undefined"
            @click="saveLocale('fr')"
          >
            FR
          </NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>
