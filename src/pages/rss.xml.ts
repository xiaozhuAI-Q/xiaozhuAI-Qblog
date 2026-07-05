import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: '小猪AI-Blog',
    description: 'AI 学习与创作 - ComfyUI、Codex、Skills',
    site: context.site || 'https://xiaozhu-ai-blog.cn',
    items: posts.map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id.replace('.md', '')}/`,
    })),
  });
}
