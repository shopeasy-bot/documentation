import { createMDX } from 'fumadocs-mdx/next';
import { exigirEmpresa } from './scripts/conferir-empresa.mjs';

// Sem os dados da empresa, /privacidade e /excluir-conta sairiam incompletas: o build para aqui e diz o que falta.
if (process.argv.includes('build')) {
  try {
    exigirEmpresa();
  } catch (erro) {
    console.error(`\n${erro.message}\n`);
    process.exit(1);
  }
}

const withMDX = createMDX();

const config = {
  reactStrictMode: true,
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/docs/:path*.mdx',
        destination: '/llms.mdx/docs/:path*',
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images-ext-1.discordapp.net' },
      { protocol: 'https', hostname: 'cdn.discordapp.com' },
      { protocol: 'https', hostname: 'media.discordapp.net' },
    ],
  }
};

export default withMDX(config);
