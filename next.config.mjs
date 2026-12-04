/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // GitHub Pages 直接按目录索引取页：/all/ → /all/index.html
  trailingSlash: true,
  // 项目站挂在 https://ccccsuper0828.github.io/portfolio/ 子路径下,
  // _next 资源与 next/link 必须带前缀;数据里的 /videos /images 路径
  // 在 src/data/projects.ts、personal.ts 的 withBase() 统一补。
  basePath: '/portfolio',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
