// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://9bow.github.io',
  base: '/learn-gemini-app',
  redirects: {
    '/02-getting-started/07-quiz/': '/learn-gemini-app/02-getting-started/09-quiz/',
    '/07-visualization/07-quiz/': '/learn-gemini-app/07-visualization/08-quiz/',
    '/08-multimodal/08-quiz/': '/learn-gemini-app/08-multimodal/09-quiz/',
    '/09-deep-research/07-quiz/': '/learn-gemini-app/09-deep-research/08-quiz/',
  },
  integrations: [
    starlight({
      head: [
        {
          tag: 'script',
          attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-NEVZJFE0PG' },
        },
        {
          tag: 'script',
          content: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-NEVZJFE0PG');`,
        },
      ],
      title: 'Gemini로 배우는 생성형 AI 활용 기초',
      defaultLocale: 'root',
      locales: {
        root: { label: '한국어', lang: 'ko' },
      },
      sidebar: [
        { label: '01. AI와 대규모 언어 모델의 이해', items: [{ autogenerate: { directory: '01-ai-fundamentals' } }] },
        { label: '02. Gemini 모바일 앱 시작하기', items: [{ autogenerate: { directory: '02-getting-started' } }] },
        { label: '03. 프롬프트 엔지니어링 기초', items: [{ autogenerate: { directory: '03-prompt-engineering' } }] },
        { label: '04. 문서 작성과 업무 보조', items: [{ autogenerate: { directory: '04-document-writing' } }] },
        { label: '05. 법령 검색 및 정책 문서 해독', items: [{ autogenerate: { directory: '05-legal-search' } }] },
        { label: '06. 데이터 분석과 통계 활용', items: [{ autogenerate: { directory: '06-data-analysis' } }] },
        { label: '07. 시각화와 브리핑 자료 구성', items: [{ autogenerate: { directory: '07-visualization' } }] },
        { label: '08. 멀티모달 활용: 이미지와 카메라', items: [{ autogenerate: { directory: '08-multimodal' } }] },
        { label: '09. 딥 리서치와 심층 분석', items: [{ autogenerate: { directory: '09-deep-research' } }] },
        { label: '10. AI 보안, 윤리, 그리고 미래', items: [{ autogenerate: { directory: '10-security-ethics' } }] },
      ],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/9bow/learn-gemini-app' },
      ],
      components: { MarkdownContent: './src/components/MarkdownContent.astro' },
      customCss: ['./src/styles/global.css', './src/styles/custom.css'],
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
