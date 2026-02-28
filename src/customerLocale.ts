export const customerLocale = {
  en: {
    ui: {
      first_name: 'Given Name',
      first_name_placeholder: 'Enter your given name',
      last_name: 'Surname',
      last_name_placeholder: 'Enter your surname',
      email: 'Work Email',
      email_placeholder: 'you@company.com',
    },
    validation: {
      required({ name }: { name: string }) {
        return `Please provide your ${name.replace('_', ' ')}.`
      },
      email() {
        return 'This doesn\'t look like a valid business email.'
      },
    },
  },
}
