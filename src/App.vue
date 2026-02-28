<script setup lang="ts">
import { ref, computed } from 'vue'
import { FormKitSchema } from '@formkit/vue'
import { formSchema } from './formSchema'
import { customerLocale as initialCustomerLocale } from './customerLocale'
import { processTranslations } from './schemaProcessor'

const customerTranslations = ref({ ...initialCustomerLocale.en.ui })

const handleSubmit = (data: unknown) => {
  console.log('Submitted:', data)
  alert('Form submitted! Check console.')
}

// Reactively process the schema whenever translations are updated
const translatedSchema = computed(() => {
  return processTranslations(formSchema, customerTranslations.value)
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex flex-col md:flex-row items-start justify-center p-4 gap-8">
    <!-- Translation Editor -->
    <div class="w-full md:w-1/3 bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-500">
      <h2 class="text-xl font-bold mb-4 text-gray-800 border-b pb-2">Translation Manager</h2>
      
      <div class="mb-6">
        <h3 class="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">Labels & Placeholders</h3>
        <div class="space-y-4">
          <div v-for="(_, key) in customerTranslations" :key="key">
            <label :for="key" class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
              {{ key.replace(/_/g, ' ') }}
            </label>
            <input
              :id="key"
              v-model="customerTranslations[key as keyof typeof customerTranslations]"
              type="text"
              class="w-full px-3 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>
        </div>
      </div>

      <div class="p-4 bg-amber-50 rounded-md border border-amber-100">
        <h3 class="text-xs font-bold text-amber-700 uppercase tracking-widest mb-2">How it works</h3>
        <p class="text-[11px] text-amber-800 leading-relaxed mb-2">
          1. <code>formSchema.ts</code> is the "Template" using <code>$t(key)</code>.
        </p>
        <p class="text-[11px] text-amber-800 leading-relaxed">
          2. A <strong>computed helper</strong> walks the JSON and swaps these for the values managed here before passing to FormKit.
        </p>
      </div>
    </div>

    <!-- Live Form Preview -->
    <div class="w-full md:w-1/2 bg-white rounded-lg shadow-md p-8 border-t-4 border-green-500">
      <h1 class="text-2xl font-bold mb-2 text-gray-800 text-center">Form Preview</h1>
      <p class="text-[11px] text-gray-400 mb-8 text-center uppercase tracking-widest font-semibold">
        Decoupled Structure & Content
      </p>

      <FormKit
        type="form"
        @submit="handleSubmit"
        #default="{ value }"
        :config="{
          classes: {
            label: 'block text-sm font-medium text-gray-700 mb-1',
            input: 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-1',
            outer: 'mb-4',
            message: 'text-red-500 text-xs mt-1',
            submit: 'w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2 transition-colors'
          }
        }"
      >
        <FormKitSchema :schema="translatedSchema" />

        <div class="mt-8 border-t pt-4">
          <h3 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Internal State</h3>
          <pre class="bg-gray-900 text-green-400 p-3 rounded text-[10px] overflow-auto shadow-inner">{{ value }}</pre>
        </div>
      </FormKit>
    </div>
  </div>
</template>
