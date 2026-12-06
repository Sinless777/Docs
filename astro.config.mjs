import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.sinlessindustries.com',
  output: 'static',
  integrations: [
    starlight({
      title: 'SinLess Field Notes',
      description: 'Public homelab and project notes from SinLess Industries.',
      social: [{ icon: 'github', label: 'Docs on GitHub', href: 'https://github.com/Sinless777/Docs' }],
      customCss: ['./src/styles/sinless.css'],
      sidebar: [
        { label: 'Homelab', items: [
          { slug: 'homelab/architecture' },
          { slug: 'homelab/backups' },
          { slug: 'homelab/dns' },
          { slug: 'homelab/maintenance' },
        ] },
        { label: 'Projects', items: [{ slug: 'projects/endless-codex' }] },
        { slug: 'about' },
      ],
    }),
  ],
});
