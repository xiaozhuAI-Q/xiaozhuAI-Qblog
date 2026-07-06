import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

// Build feed <link> values that already include the configured base path
// (import.meta.env.BASE_URL is '/' in dev or '/xiaozhuAI-Qblog/' in production).
const base = import.meta.env.BASE_URL;

export async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: '小猪AI-Blog',
    description: 'AI 学习与创作 - ComfyUI、Codex、Skills',
    site: context.site || 'https://xiaozhuai-q.github.io/xiaozhuAI-Qblog',
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `${base}blog/${post.id.replace('.md', '')}/`,
    })),
  });
}
