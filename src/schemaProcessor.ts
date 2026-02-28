import type { FormKitSchemaDefinition, FormKitSchemaNode } from '@formkit/core'

/**
 * A utility to recursively walk a FormKit schema and replace any 
 * string values containing "$t(key)" with a translation.
 * 
 * @param schema - The FormKit schema definition to process
 * @param translations - A record of keys and their translated values
 * @returns A new schema with translated strings
 */
export function processTranslations(
  schema: FormKitSchemaDefinition, 
  translations: Record<string, string>
): FormKitSchemaDefinition {
  if (!Array.isArray(schema)) return schema

  return schema.map((node) => {
    // If it's not an object (e.g., a string or number), return as is
    if (typeof node !== 'object' || node === null) return node

    // Shallow clone the node to avoid mutating the original schema
    const newNode = { ...node } as any

    // Recursively process all properties of the node
    for (const key in newNode) {
      const value = newNode[key]

      if (typeof value === 'string') {
        // Look for the $t(key_name) pattern using a regex
        // This allows for $t(some_key) or even partial strings like "Label: $t(key)"
        newNode[key] = value.replace(/\$t\(([^)]+)\)/g, (_, tKey) => {
          return translations[tKey] || `$t(${tKey})` // Fallback to original if key missing
        })
      } else if (Array.isArray(newNode[key])) {
        // If the property is an array (like 'children'), recurse
        newNode[key] = processTranslations(newNode[key], translations)
      } else if (typeof value === 'object' && value !== null) {
        // If it's a nested object (like 'attrs'), we could recurse here too if needed
        // For FormKit schema, usually children is the main thing to recurse
      }
    }

    return newNode as FormKitSchemaNode
  })
}
