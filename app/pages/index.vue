<script setup lang="ts">
const { locale, t, tm, rt } = useI18n()
const localePath = useLocalePath()
const { fetchPosts, formatDate } = useLocalizedPosts()

const head = useLocaleHead({ addSeoAttributes: true })
useHead(() => ({
  htmlAttrs: head.value.htmlAttrs,
  title: t('meta.title'),
  meta: [
    { name: 'description', content: t('meta.description') },
    ...(head.value.meta || []),
  ],
  link: head.value.link || [],
}))

interface OpenSourceItem {
  name: string
  description: string
  links: { label: string; url: string }[]
}

interface WorkItem {
  period: string
  company: string
  role: string
  summary: string
  highlights: string[]
}

const openSourceItems = computed<OpenSourceItem[]>(() => {
  const raw = tm('openSource') as any[]
  return raw.map((item) => ({
    name: rt(item.name),
    description: rt(item.description),
    links: (item.links || []).map((link: any) => ({
      label: rt(link.label),
      url: rt(link.url),
    })),
  }))
})

const workItems = computed<WorkItem[]>(() => {
  const raw = tm('work') as any[]
  return raw.map((item) => ({
    period: rt(item.period),
    company: rt(item.company),
    role: rt(item.role),
    summary: rt(item.summary),
    highlights: (item.highlights || []).map((entry: any) => rt(entry)),
  }))
})

const { data: latestPosts } = await useAsyncData(
  () => `home-posts-${locale.value}`,
  async () => (await fetchPosts()).slice(0, 5),
  { watch: [locale] },
)

const postHref = (path: string) => {
  const slug = path.split('/').filter(Boolean).pop()
  return localePath(`/posts/${slug}`)
}
</script>

<template>
  <div>
    <section class="hero">
      <h1 class="hero-name">{{ t('hero.name') }}</h1>
      <p class="hero-role">{{ t('hero.role') }}</p>
      <p class="hero-intro">{{ t('hero.intro') }}</p>
    </section>

    <section class="section" aria-labelledby="heading-oss">
      <h2 id="heading-oss" class="section-title">{{ t('sections.openSource') }}</h2>
      <div class="project-list">
        <article v-for="item in openSourceItems" :key="item.name">
          <div class="project-head">
            <h3 class="project-name">{{ item.name }}</h3>
            <div class="project-links">
              <a
                v-for="link in item.links"
                :key="link.url"
                :href="link.url"
                rel="noopener"
              >
                {{ link.label }}
              </a>
            </div>
          </div>
          <p class="project-desc">{{ item.description }}</p>
        </article>
      </div>
    </section>

    <section class="section" aria-labelledby="heading-work">
      <h2 id="heading-work" class="section-title">{{ t('sections.selectedWork') }}</h2>
      <div class="work-list">
        <article v-for="item in workItems" :key="item.company" class="work-item">
          <div class="work-period">{{ item.period }}</div>
          <div>
            <h3 class="work-company">{{ item.company }}</h3>
            <p class="work-role">{{ item.role }}</p>
            <p class="work-summary">{{ item.summary }}</p>
            <p
              v-for="(highlight, idx) in item.highlights"
              :key="idx"
              class="work-detail"
            >
              {{ highlight }}
            </p>
          </div>
        </article>
      </div>
      <p class="background-note">{{ t('background') }}</p>
    </section>

    <section
      v-if="latestPosts && latestPosts.length > 0"
      class="section"
      aria-labelledby="heading-posts"
    >
      <h2 id="heading-posts" class="section-title">{{ t('sections.latestPosts') }}</h2>
      <div class="post-list">
        <article v-for="post in latestPosts" :key="post.path" class="post-row">
          <time class="post-date" :datetime="post.date">{{ formatDate(post.date) }}</time>
          <div>
            <NuxtLink :to="postHref(post.path)" class="post-link">{{ post.title }}</NuxtLink>
            <p v-if="post.description" class="post-desc">{{ post.description }}</p>
          </div>
        </article>
      </div>
      <p class="section-more">
        <NuxtLink :to="localePath('/posts')">{{ t('sections.viewAllPosts') }}</NuxtLink>
      </p>
    </section>
  </div>
</template>
