<script setup>
import { watchLang } from '@changba-compnent-v3/cli/client'
import VaButton from '..'
import { t, use } from './locale'

watchLang(use, 'pc')
</script>

<template>
  <va-button color="#03A9F4">{{ t('start') }}</va-button>
</template>
