import type { FormKitSchemaDefinition } from '@formkit/core'

export const formSchema: FormKitSchemaDefinition = [
  {
    $formkit: 'text',
    name: 'first_name',
    label: '$t(first_name)',
    placeholder: '$t(first_name_placeholder)',
    validation: 'required',
  },
  {
    $formkit: 'text',
    name: 'last_name',
    label: '$t(last_name)',
    placeholder: '$t(last_name_placeholder)',
    validation: 'required',
  },
  {
    $formkit: 'email',
    name: 'email',
    label: '$t(email)',
    placeholder: '$t(email_placeholder)',
    validation: 'required|email',
  },
]
