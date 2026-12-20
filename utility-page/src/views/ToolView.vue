<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { toolConfigs } from '../data/tools'
import CalculatorTool from '../components/tools/CalculatorTools.vue'
import ConverterTool from '../components/tools/ConverterTools.vue'
import ValidatorTool from '../components/tools/ValidatorTools.vue'

const route = useRoute()

const toolComponents = {
  calculator: CalculatorTool,
  converter: ConverterTool,
  validator: ValidatorTool,
}

const config = computed(
  () => toolConfigs[`${route.params.category}/${route.params.tool}`]
)

const activeComponent = computed(() => toolComponents[route.params.category])
</script>

<template>
  <section v-if="config" class="space-y-6">
    <header>
      <h1 class="text-3xl font-bold tracking-tight text-slate-900">
        {{ config.title }}
      </h1>
      <p class="mt-2 text-slate-600">{{ config.description }}</p>
    </header>

    <component
      :is="activeComponent"
      v-if="activeComponent"
      :tool="route.params.tool"
    />
    <p v-else class="text-sm text-slate-500">No UI for this category yet.</p>
  </section>

  <section v-else class="space-y-2">
    <h1 class="text-2xl font-bold text-slate-900">Tool not found</h1>
    <p class="text-slate-600">
      No tool matches “{{ route.params.category }}/{{ route.params.tool }}”.
    </p>
  </section>
</template>