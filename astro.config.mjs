// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://afrokernel.com',
  integrations: [
    starlight({
      title: 'AfroKernel',
      description: 'Practical Linux administration guides, commands and projects. Free and open.',
      logo: {
        src: './src/assets/afrokernel-logo.svg',
        alt: 'AfroKernel logo: a penguin with an afro',
      },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      components: {
        Footer: './src/components/Footer.astro',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/AfroKernel' },
        { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@afrokernel-linux' },
      ],
      sidebar: [
        { label: 'Linux News', link: '/news/' },
        { label: 'Linux & DevOps Course', collapsed: true, items: [{ autogenerate: { directory: 'course' } }] },
        { label: 'Getting Started', collapsed: true, items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'System Administration', collapsed: true, items: [{ autogenerate: { directory: 'sysadmin' } }] },
        { label: 'Networking Basics', collapsed: true, items: [{ autogenerate: { directory: 'networking' } }] },
        { label: 'Troubleshooting', collapsed: true, items: [{ autogenerate: { directory: 'troubleshooting' } }] },
        { label: 'Servers & Services', collapsed: true, items: [{ autogenerate: { directory: 'services' } }] },
        { label: 'Operations', collapsed: true, items: [{ autogenerate: { directory: 'operations' } }] },
        { label: 'RHCSA Prep', collapsed: true, items: [{ autogenerate: { directory: 'rhcsa' } }] },
        { label: 'Automation with Ansible', collapsed: true, items: [{ autogenerate: { directory: 'ansible' } }] },
        { label: 'DevOps', collapsed: true, items: [{ autogenerate: { directory: 'devops' } }] },
        { label: 'Knowledge Quizzes', collapsed: true, items: [{ autogenerate: { directory: 'quizzes' } }] },
        { label: 'Tools', collapsed: true, items: [{ autogenerate: { directory: 'tools' } }] },
        { label: 'For Developers', collapsed: true, items: [{ autogenerate: { directory: 'developers' } }] },
        { label: 'Real Projects', collapsed: true, items: [{ autogenerate: { directory: 'projects' } }] },
        { label: 'Reference', collapsed: true, items: [{ autogenerate: { directory: 'reference' } }] },
      ],
    }),
  ],
});
