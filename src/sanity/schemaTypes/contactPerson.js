import { defineField, defineType } from 'sanity'

/** A regional leader shown under "Expertise Across India" on /contact. */
export const contactPerson = defineType({
    name: 'contactPerson',
    title: 'Contact Page Person',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'location',
            title: 'Location',
            description: 'Shown under the name, for example "Kolkata, India".',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'image',
            title: 'Photo',
            description: 'Shown in a circle. Use the crop tool to centre the face.',
            type: 'image',
            options: { hotspot: true },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'order',
            title: 'Display Order',
            description: 'Lower numbers show first. People without a number show last.',
            type: 'number',
        }),
    ],
    orderings: [
        {
            title: 'Display Order',
            name: 'orderAsc',
            by: [{ field: 'order', direction: 'asc' }],
        },
    ],
    preview: {
        select: { title: 'name', subtitle: 'location', media: 'image' },
    },
})
