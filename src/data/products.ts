/**
 * Catálogo oficial da Noroeste Sacaria.
 * Para atualizar fotos, medidas ou incluir preços, edite apenas este arquivo.
 * As imagens ficam em /public/media/products — fotos com fundo branco funcionam
 * automaticamente (mix-blend-multiply); PNGs transparentes também.
 */

export type ProductLine = 'xadrez' | 'branco'

export interface Product {
  code: string
  name: string
  line: ProductLine
  size: 'Médio' | 'Grande' | 'Big'
  /** Medida em centímetros (largura × altura) */
  width: number
  height: number
  image: string
  description: string
  /** Preço opcional — quando definido, aparece no card e na tabela */
  price?: number
}

export const productLines: Record<ProductLine, { label: string; short: string }> = {
  xadrez: { label: 'Linha Xadrez Azul', short: 'Xadrez Azul' },
  branco: { label: 'Linha Branco Alvejado', short: 'Branco Alvejado' },
}

export const products: Product[] = [
  {
    code: 'XG',
    name: 'Xadrez Grande',
    line: 'xadrez',
    size: 'Grande',
    width: 65,
    height: 45,
    image: '/media/products/xadrez.jpg',
    description: 'Trama xadrez azul encorpada, ideal para cozinha e limpeza pesada.',
  },
  {
    code: 'BG',
    name: 'Branco Grande',
    line: 'branco',
    size: 'Grande',
    width: 65,
    height: 45,
    image: '/media/products/branco.jpg',
    description: 'Algodão alvejado de alta absorção, branco impecável lavagem após lavagem.',
  },
  {
    code: 'XM',
    name: 'Xadrez Médio',
    line: 'xadrez',
    size: 'Médio',
    width: 62,
    height: 40,
    image: '/media/products/xadrez.jpg',
    description: 'O clássico pano de chão xadrez, no tamanho certo para o dia a dia.',
  },
  {
    code: 'BM',
    name: 'Branco Médio',
    line: 'branco',
    size: 'Médio',
    width: 62,
    height: 40,
    image: '/media/products/branco.jpg',
    description: 'Versátil e leve, perfeito para a limpeza do dia a dia sem soltar fiapos.',
  },
  {
    code: 'XBIG',
    name: 'Xadrez Big',
    line: 'xadrez',
    size: 'Big',
    width: 80,
    height: 60,
    image: '/media/products/xadrez.jpg',
    description: 'Formato ampliado para limpeza de pisos, oficinas e uso profissional.',
  },
  {
    code: 'BBIG',
    name: 'Branco Big',
    line: 'branco',
    size: 'Big',
    width: 80,
    height: 60,
    image: '/media/products/branco.jpg',
    description: 'Grande, resistente e absorvente para cozinhas industriais e serviços.',
  },
]

export const formatSize = (p: Pick<Product, 'width' | 'height'>) => `${p.width} × ${p.height} cm`

export const formatPrice = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
