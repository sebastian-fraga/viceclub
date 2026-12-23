import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'notificationBanner',
  title: 'Notification Banner',
  type: 'document',

  fields: [
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
      initialValue: false,
    }),

    defineField({
      name: 'text',
      title: 'Text',
      type: 'object',
      fields: [
        defineField({
          name: 'es',
          title: 'Español',
          type: 'string',
        }),
        defineField({
          name: 'en',
          title: 'English',
          type: 'string',
        }),
        defineField({
          name: 'fr',
          title: 'Français',
          type: 'string',
        }),
        defineField({
          name: 'pt',
          title: 'Português',
          type: 'string',
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
    }),

    defineField({
      name: 'modalBlocks',
      title: 'Contenido del modal',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'modalBlock',
          title: 'Bloque',
          fields: ['es', 'en', 'fr', 'pt'].map((lang) =>
            defineField({
              name: lang,
              title: lang.toUpperCase(),
              type: 'array',
              of: [{type: 'block'}],
            }),
          ),
          preview: {prepare: () => ({title: 'Bloque de texto'})},
        },
      ],
    }),

    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
    }),

    defineField({
      name: 'gradient',
      title: 'Color del degradado',
      type: 'string',
      options: {
        list: [
          {title: 'Violeta', value: 'violet'},
          {title: 'Naranja', value: 'orange'},
        ],
        layout: 'radio',
      },
      initialValue: 'violet',
    }),

    defineField({
      name: 'textColor',
      title: 'Color del texto',
      type: 'string',
      options: {
        list: [
          {title: 'Blanco', value: 'white'},
          {title: 'Negro', value: 'black'},
          {title: 'Violeta', value: 'violet'},
        ],
        layout: 'radio',
      },
      initialValue: 'white',
    }),

    defineField({
      name: 'startDate',
      title: 'Start date',
      type: 'datetime',
    }),

    defineField({
      name: 'endDate',
      title: 'End date',
      type: 'datetime',
    }),
  ],
})
