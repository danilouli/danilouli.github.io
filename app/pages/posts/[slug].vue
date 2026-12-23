<script setup lang="ts">
const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()
const { formatDate } = useLocalizedPosts()

const slug = computed(() => String(route.params.slug || ''))
const collection = computed(() => (locale.value === 'fr' ? 'postsFr' : 'postsEn'))
const contentPath = computed(() => `/${locale.value}/posts/${slug.value}`)

const { data: post } = await useAsyncData(
  () => `post-${locale.value}-${slug.value}`,
  () => queryCollection(collection.value).path(contentPath.value).first(),
  { watch: [locale, slug] },
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

useHead(() => ({
  title: post.value ? `${post.value.title} — Daniel Saadia` : 'Daniel Saadia',
  meta: post.value?.description
    ? [{ name: 'description', content: post.value.description }]
    : [],
}))
</script>

<template>
  <article v-if="post">
    <NuxtLink :to="localePath('/posts')" class="article-back">
      {{ t('posts.backToPosts') }}
    </NuxtLink>

    <h1 class="article-title">{{ post.title }}</h1>
    <p class="article-meta">
      <time :datetime="post.date">{{ formatDate(post.date) }}</time>
    </p>

    <p v-if="post.alsoOn && post.alsoOn.length > 0" class="article-also">
      {{ t('posts.alsoOn') }}:
      <template v-for="(item, idx) in post.alsoOn" :key="item.url">
        <a :href="item.url" rel="noopener">{{ item.label }}</a><span v-if="idx < post.alsoOn.length - 1">, </span>
      </template>
    </p>

    <div class="prose">
      <ContentRenderer :value="post" />
    </div>
  </article>
</template>
