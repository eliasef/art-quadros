import { drizzle } from "drizzle-orm/mysql2";
import { products } from "./drizzle/schema.js";
import "dotenv/config";

const db = drizzle(process.env.DATABASE_URL);

const sampleProducts = [
  {
    title: "Abstrato Moderno - Cores Vibrantes",
    description: "Quadro abstrato contemporâneo com cores vibrantes e formas geométricas. Perfeito para ambientes modernos e minimalistas. Impressão em alta qualidade em canvas premium.",
    price: 29900, // R$ 299,00
    imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80",
    category: "Abstrato",
    featured: 1,
    stock: 15,
  },
  {
    title: "Paisagem Natural - Montanhas ao Pôr do Sol",
    description: "Bela paisagem de montanhas com pôr do sol em tons quentes. Ideal para salas de estar e quartos. Traz tranquilidade e conexão com a natureza.",
    price: 34900, // R$ 349,00
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    category: "Paisagem",
    featured: 1,
    stock: 12,
  },
  {
    title: "Minimalista Geométrico - Preto e Branco",
    description: "Design minimalista com formas geométricas em preto e branco. Elegante e atemporal, combina com qualquer decoração.",
    price: 24900, // R$ 249,00
    imageUrl: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&q=80",
    category: "Minimalista",
    featured: 1,
    stock: 20,
  },
  {
    title: "Botânico - Folhagens Tropicais",
    description: "Ilustração botânica de folhagens tropicais em tons de verde. Traz frescor e vida para qualquer ambiente.",
    price: 27900, // R$ 279,00
    imageUrl: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80",
    category: "Botânico",
    featured: 0,
    stock: 18,
  },
  {
    title: "Arte Urbana - Street Art Colorida",
    description: "Arte urbana vibrante com grafite e elementos de street art. Para ambientes jovens e descolados.",
    price: 31900, // R$ 319,00
    imageUrl: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80",
    category: "Urbano",
    featured: 0,
    stock: 10,
  },
  {
    title: "Abstrato Aquarela - Tons Pastel",
    description: "Aquarela abstrata em tons pastel suaves. Delicado e sofisticado, perfeito para quartos e escritórios.",
    price: 26900, // R$ 269,00
    imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
    category: "Abstrato",
    featured: 0,
    stock: 14,
  },
  {
    title: "Paisagem Marinha - Oceano Azul",
    description: "Vista serena do oceano em tons de azul. Transmite calma e paz, ideal para ambientes de relaxamento.",
    price: 32900, // R$ 329,00
    imageUrl: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80",
    category: "Paisagem",
    featured: 1,
    stock: 11,
  },
  {
    title: "Geométrico Dourado - Luxo Moderno",
    description: "Padrões geométricos com detalhes em dourado. Sofisticado e luxuoso, adiciona elegância ao ambiente.",
    price: 38900, // R$ 389,00
    imageUrl: "https://images.unsplash.com/photo-1551732998-9d6b7f6f6e1f?w=800&q=80",
    category: "Minimalista",
    featured: 0,
    stock: 8,
  },
  {
    title: "Botânico - Cactos e Suculentas",
    description: "Ilustração de cactos e suculentas em estilo minimalista. Moderno e charmoso.",
    price: 25900, // R$ 259,00
    imageUrl: "https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=800&q=80",
    category: "Botânico",
    featured: 0,
    stock: 16,
  },
  {
    title: "Abstrato Expressionista - Explosão de Cores",
    description: "Arte expressionista abstrata com explosão de cores vibrantes. Energético e impactante.",
    price: 35900, // R$ 359,00
    imageUrl: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80",
    category: "Abstrato",
    featured: 1,
    stock: 13,
  },
  {
    title: "Paisagem Urbana - Skyline Noturno",
    description: "Skyline de cidade à noite com luzes brilhantes. Moderno e cosmopolita.",
    price: 33900, // R$ 339,00
    imageUrl: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&q=80",
    category: "Urbano",
    featured: 0,
    stock: 9,
  },
  {
    title: "Minimalista Linha - Desenho Contínuo",
    description: "Arte minimalista com desenho de linha contínua. Elegante e contemporâneo.",
    price: 22900, // R$ 229,00
    imageUrl: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&q=80",
    category: "Minimalista",
    featured: 0,
    stock: 22,
  },
];

async function seed() {
  console.log("🌱 Iniciando seed de produtos...");
  
  try {
    for (const product of sampleProducts) {
      await db.insert(products).values(product);
      console.log(`✓ Produto adicionado: ${product.title}`);
    }
    
    console.log(`\n✅ Seed concluído! ${sampleProducts.length} produtos adicionados.`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro ao fazer seed:", error);
    process.exit(1);
  }
}

seed();
