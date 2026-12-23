import { defineCollection, z } from 'astro:content';
import { contentLoader } from './loaders/sanity';

const news = defineCollection({
  loader: contentLoader('news', './src/content/blog'),
  schema: z.object({
    title: z.string(),
    authorOrganization: z.string().optional(),
    pubDate: z.coerce.date(),
    dateModified: z.coerce.date().optional(),
    keyTakeaways: z.array(z.string().min(1)).min(3).max(4).optional(),
    glossary: z.array(z.object({ term: z.string().min(1), definition: z.string().min(1) })).default([]),
    archiveNote: z.string().optional(),
    howTo: z.object({
      name: z.string().min(1),
      steps: z.array(z.object({ name: z.string().min(1), text: z.string().min(1) })).min(2)
    }).optional(),
    slug: z.string(),
    category: z.enum(['Aktualności', 'Rynek', 'Wiedza', 'Właściwości mechaniczne stali', 'Wymiary rur stalowych']),
    source: z.string().url(),
    description: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string()
    })).optional()
  })
});

const services = defineCollection({
  loader: contentLoader('services', './src/content/services'),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    slug: z.string(),
    description: z.string(),
    source: z.string().url(),
    order: z.number(),
    image: z.string().optional(),
    imageAlt: z.string().optional()
  })
});

const production = defineCollection({
  loader: contentLoader('production', './src/content/production'),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    slug: z.string(),
    description: z.string(),
    source: z.string().url(),
    order: z.number(),
    image: z.string().optional(),
    imageAlt: z.string().optional()
  })
});

const jobs = defineCollection({
  loader: contentLoader('jobs', './src/content/jobs'),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    pubDate: z.coerce.date().optional(),
    location: z.string().optional(),
    description: z.string(),
    source: z.string().url().optional(),
    order: z.number()
  })
});

const delivery = defineCollection({
  loader: contentLoader('delivery', './src/content/delivery'),
  schema: z.object({
    title: z.string(),
    city: z.string(),
    slug: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    source: z.string().url(),
    order: z.number()
  })
});

const steelPipeCategories = defineCollection({
  loader: contentLoader('steelPipeCategories', './src/content/steel-pipe-categories'),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    tldr: z.string().min(40).max(700).optional(),
    faq: z.array(z.object({
      question: z.string().min(1),
      answer: z.string().min(1)
    })).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    source: z.string().url(),
    order: z.number()
  })
});

const steelPipeProducts = defineCollection({
  loader: contentLoader('steelPipeProducts', './src/content/steel-pipe-products'),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    sku: z.string().optional(),
    category: z.string(),
    description: z.string(),
    specification: z.string().optional(),
    technicalSummary: z.string().min(40).optional(),
    steelGrade: z.string().optional(),
    productionMethod: z.string().optional(),
    intendedUse: z.string().optional(),
    technicalParameters: z.array(z.object({
      label: z.string(),
      value: z.string()
    })).default([]),
    qualityStatement: z.string().optional(),
    documents: z.array(z.object({
      title: z.string(),
      url: z.string().url(),
      type: z.enum(['DoP', 'Atest', 'Certyfikat', 'Karta techniczna'])
    })).default([]),
    order: z.number()
  })
});

export const collections = { news, services, production, jobs, delivery, steelPipeCategories, steelPipeProducts };
