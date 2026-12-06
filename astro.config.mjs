import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.sinlessindustries.com',
  output: 'static',
  integrations: [
    starlight({
      title: 'SinLess Industries Docs',
      description: 'Public guides from SinLess Industries.',
      customCss: ['./src/styles/sinless.css'],
      sidebar: [{ label: 'Homelab', items: [
        { slug: 'homelab/architecture' },
        { slug: 'homelab/backups' },
        { slug: 'homelab/dns' },
        { slug: 'homelab/maintenance' },
      ] }],
    }),
  ],
});
