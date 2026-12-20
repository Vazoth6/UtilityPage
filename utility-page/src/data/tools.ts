export const toolGroups = [
    {
        label: 'Calculator',
        items: [
            { name: 'Basic Calculator', to: '/tools/calculator/basic-calculator', description: 'A simple calculator for basic arithmetic operations.' },
            { name: 'Scientific Calculator', to: '/tools/calculator/scientific', description: 'A more advanced calculator with scientific functions.' },
        ],
    },
    {
        label: 'Converter',
        items: [
            { name: 'Converter 1', to: '/tools/converter/1', description: 'A unit converter for converting between different units of measurement.' },
            { name: 'Converter 2', to: '/tools/converter/2', description: 'A currency converter for converting between different currencies.' },
        ],
    },
    {
        label: 'Validator',
        items: [
            { name: 'JSON Validator', to: '/tools/validator/1', description: 'Validate JSON syntax.' },
            { name: 'Password Validator', to: '/tools/validator/2', description: 'Check password strength.' },
            { name: 'URL Validator', to: '/tools/validator/3', description: 'Validate URL format.' },
        ],
    },
]

export const toolConfigs = Object.fromEntries(
  toolGroups.flatMap(group =>
    group.items.map(item => [
      item.to.replace('/tools/', ''),
      { name: item.name, description: item.description },
    ])
  )
)