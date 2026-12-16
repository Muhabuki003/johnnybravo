import type { Collection } from 'tinacms';

export const configCollection: Collection = {
  name: 'config',
  label: 'Site Settings (header + footer)',
  path: 'src/content/config',
  match: { include: 'config' },
  format: 'json',
  ui: { global: true },
  fields: [
    {
      type: 'object',
      name: 'seo',
      label: 'Site identity',
      fields: [
        { type: 'string', name: 'title', label: 'Site name', isTitle: true, required: true },
        { type: 'string', name: 'description', label: 'Default search description' },
      ],
    },
    {
      type: 'object',
      name: 'brand',
      label: 'Header brand',
      fields: [
        { type: 'string', name: 'name', label: 'Business name' },
        { type: 'string', name: 'sub', label: 'Sub-line under the name' },
        { type: 'image', name: 'logo', label: 'Logo (light background)' },
        { type: 'image', name: 'logoReverse', label: 'Logo reversed (footer)' },
      ],
    },
    {
      type: 'object',
      name: 'nav',
      label: 'Navigation menu',
      list: true,
      ui: { itemProps: (item: any) => ({ label: item?.label }) },
      fields: [
        { type: 'string', name: 'label', label: 'Link label' },
        { type: 'string', name: 'href', label: 'Link target' },
      ],
    },
    {
      type: 'object',
      name: 'cta',
      label: 'Header button',
      fields: [
        { type: 'string', name: 'label', label: 'Button label' },
        { type: 'string', name: 'href', label: 'Button link' },
      ],
    },
    {
      type: 'object',
      name: 'footer',
      label: 'Footer',
      fields: [
        { type: 'string', name: 'blurb', label: 'Footer blurb', ui: { component: 'textarea' } },
        { type: 'string', name: 'email', label: 'Contact email' },
        { type: 'string', name: 'city', label: 'City line' },
        { type: 'string', name: 'license', label: 'License line' },
        {
          type: 'object',
          name: 'social',
          label: 'Social links',
          list: true,
          ui: { itemProps: (item: any) => ({ label: item?.label }) },
          fields: [
            { type: 'string', name: 'label', label: 'Label' },
            { type: 'string', name: 'href', label: 'URL' },
          ],
        },
        { type: 'string', name: 'servicesHeading', label: 'Services column heading' },
        {
          type: 'object',
          name: 'servicesLinks',
          label: 'Services column links',
          list: true,
          ui: { itemProps: (item: any) => ({ label: item?.label }) },
          fields: [
            { type: 'string', name: 'label', label: 'Label' },
            { type: 'string', name: 'href', label: 'Link target' },
          ],
        },
        { type: 'string', name: 'quickHeading', label: 'Quick links heading' },
        {
          type: 'object',
          name: 'quickLinks',
          label: 'Quick links',
          list: true,
          ui: { itemProps: (item: any) => ({ label: item?.label }) },
          fields: [
            { type: 'string', name: 'label', label: 'Label' },
            { type: 'string', name: 'href', label: 'Link target' },
          ],
        },
      ],
    },
  ],
};
