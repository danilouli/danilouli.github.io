<script setup lang="ts">
const { locale, t } = useI18n()
const localePath = useLocalePath()
const { fetchPosts, formatDate } = useLocalizedPosts()

const head = useLocaleHead({ addSeoAttributes: true })
useHead(() => ({
  htmlAttrs: head.value.htmlAttrs,
  title: `${t('posts.title')} — Daniel Saadia`,
  meta: [
    { name: 'description', content: t('posts.subtitle') },
    ...(head.value.meta || []),
  ],
  link: head.value.link || [],
}))

const { data: posts } = await useAsyncData(
  () => `posts-list-${locale.value}`,
  () => fetchPosts(),
  { watch: [locale] },
)

const postHref = (path: string) => {
  const slug = path.split('/').filter(Boolean).pop()
  return localePath(`/posts/${slug}`)
}
</script>

<template>
  <div>
    <section class="posts-header">
      <h1 class="posts-title">{{ t('posts.title') }}</h1>
      <p class="posts-subtitle">{{ t('posts.subtitle') }}</p>
    </section>

    <section class="section">
      <div v-if="posts && posts.length > 0" class="post-list">
        <article v-for="post in posts" :key="post.path" class="post-row">
          <time class="post-date" :datetime="post.date">{{ formatDate(post.date) }}</time>
          <div>
            <NuxtLink :to="postHref(post.path)" class="post-link">{{ post.title }}</NuxtLink>
            <p v-if="post.description" class="post-desc">{{ post.description }}</p>
          </div>
        </article>
      </div>
      <p v-else class="posts-subtitle">{{ t('posts.empty') }}</p>
    </section>
  </div>
</template>
