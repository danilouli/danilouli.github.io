<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <div class="footer-links">
        <a href="mailto:danielsaadia@dyod.io">danielsaadia@dyod.io</a>
        <a href="https://github.com/danilouli" rel="noopener">GitHub</a>
        <a href="https://www.linkedin.com/in/dsaadia/" rel="noopener">LinkedIn</a>
        <a href="https://x.com/ddyods" rel="noopener">X</a>
      </div>
      <span class="footer-location">{{ t('footer.location') }}</span>
    </div>
  </footer>
</template>
