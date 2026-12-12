// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://afrokernel.com',
  integrations: [
    starlight({
      title: 'AfroKernel',
      description: 'Practical Linux administration guides, commands and projects. Free and open.',
      customCss: ['./src/styles/custom.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/AfroKernel' },
        { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
      ],
      sidebar: [
        { label: 'Linux News', link: '/news/' },
        { label: 'Getting Started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'System Administration', items: [{ autogenerate: { directory: 'sysadmin' } }] },
        { label: 'Troubleshooting', items: [{ autogenerate: { directory: 'troubleshooting' } }] },
        { label: 'Servers & Services', items: [{ autogenerate: { directory: 'services' } }] },
        { label: 'Operations', items: [{ autogenerate: { directory: 'operations' } }] },
        { label: 'RHCSA Prep', items: [{ autogenerate: { directory: 'rhcsa' } }] },
        { label: 'Automation with Ansible', items: [{ autogenerate: { directory: 'ansible' } }] },
        { label: 'Knowledge Quizzes', items: [{ autogenerate: { directory: 'quizzes' } }] },
        { label: 'Tools', items: [{ autogenerate: { directory: 'tools' } }] },
        { label: 'For Developers', items: [{ autogenerate: { directory: 'developers' } }] },
        { label: 'Real Projects', items: [{ autogenerate: { directory: 'projects' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
      ],
    }),
  ],
});
