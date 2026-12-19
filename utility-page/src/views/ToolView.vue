<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
impor

const route = useRoute()

const toolConfigs = {
  'calculator/1': {
    title: 'Calculator 1',
    description: 'Basic arithmetic calculator.',
  },
  'calculator/2': {
    title: 'Calculator 2',
    description: 'Scientific calculator.',
  },
  'converter/1': {
    title: 'Converter 1',
    description: 'Unit converter.',
  },
  'converter/2': {
    title: 'Converter 2',
    description: 'Currency converter.',
  },
  'validator/1': {
    title: 'JSON Validator',
    description: 'Validate JSON syntax.',
  },
  'validator/2': {
    title: 'Password Validator',
    description: 'Check password strength.',
  },
  'validator/3': {
    title: 'URL Validator',
    description: 'Validate URL format.',
  },
}

const config = computed(
  () => toolConfigs[`${route.params.category}/${route.params.tool}`]
)
</script>

<template>
  <section v-if="config" class="space-y-4">
    <header>
      <h1 class="text-3xl font-bold tracking-tight text-slate-900">
        {{ config.title }}
      </h1>
      <p class="mt-2 text-slate-600">{{ config.description }}</p>
    </header>

    <!-- Shared tool UI will go here -->
    <div class="rounded-xl border border-slate-200 p-6">
      <p class="text-sm text-slate-500">
        Tool interface goes here.
      </p>
    </div>
  </section>

  <section v-else class="space-y-2">
    <h1 class="text-2xl font-bold text-slate-900">Tool not found</h1>
    <p class="text-slate-600">
      No tool matches “{{ route.params.category }}/{{ route.params.tool }}”.
    </p>
  </section>
</template>