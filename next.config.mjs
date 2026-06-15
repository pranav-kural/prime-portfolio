import createMDX from '@next/mdx';

const prettyCodeOptions = {
  theme: { light: 'vitesse-light', dark: 'vitesse-dark' },
  keepBackground: false,
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-frontmatter', 'remark-gfm'],
    rehypePlugins: [
      'rehype-slug',
      ['rehype-autolink-headings', { behavior: 'wrap' }],
      ['rehype-pretty-code', prettyCodeOptions],
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  experimental: {
    mdxRs: false, // we use remark/rehype plugins which require the JS pipeline
  },
};

export default withMDX(nextConfig);
