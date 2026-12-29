import { botSource, devSource } from '@/lib/sourcer';
import { getLLMText } from '@/lib/get-llm-text';
import { AI_FACTS } from '@/lib/seo';

export const revalidate = false;

export async function GET() {
  const pages = [
    ...botSource.getPages(),
    ...devSource.getPages(),
  ];
  const scanned = await Promise.all(pages.map(getLLMText));
  return new Response(['# ShopEasy: bot de vendas grátis para Discord, com 0% de taxa nas vendas', '', AI_FACTS, '# Documentação completa', '', ...scanned].join('\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
