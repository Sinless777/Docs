import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.sinlessindustries.com',
  output: 'static',
  integrations: [
    starlight({
      title: 'SinLess Industries',
      description: 'Andy’s homelab, projects, portfolio, and public documentation.',
      social: [{ icon: 'github', label: 'Docs on GitHub', href: 'https://github.com/Sinless777/Docs' }],
      customCss: ['./src/styles/sinless.css'],
      components: { Header: './src/components/SiteHeader.astro' },
      sidebar: [
        { slug: 'docs' },
        { label: 'Homelab', items: [
          { slug: 'homelab/architecture' },
          { slug: 'homelab/backups' },
          { slug: 'homelab/dns' },
          { slug: 'homelab/maintenance' },
        ] },
      ],
    }),
  ],
});
