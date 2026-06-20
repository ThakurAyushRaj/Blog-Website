export interface Article {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  summary: string;
}

export const articles: Article[] = [
  {
    id: 'crm-strategies-2026',
    title: 'Top 10 CRM Strategies for 2026',
    category: 'Strategies',
    author: 'Sarah Jenkins',
    date: 'Oct 12, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
    summary: 'Master the next decade of relationship management with these battle-tested strategies for the modern real estate professional.',
  },
  {
    id: 'automation-real-estate',
    title: 'How Automation is Changing Real Estate',
    category: 'Technology',
    author: 'Marcus Chen',
    date: 'Oct 10, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    summary: 'From AI follow-ups to automated transaction tracking, discover how technology is stripping away the mundane and amplifying the human.',
  },
  {
    id: 'future-lead-nurturing',
    title: 'The Future of Lead Nurturing',
    category: 'Insights',
    author: 'Elena Rodriguez',
    date: 'Oct 08, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    summary: 'The old drip campaigns are dead. Learn the new architecture of engagement that converts cold leads into lifelong clients.',
  },
  {
    id: 'real-estate-crm',
    title: 'Real Estate CRM: The Brutal Truth',
    category: 'Guides',
    author: 'Estate Journal Editorial',
    date: 'Oct 24, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000',
    summary: 'A comprehensive deep dive into leveraging customer relationship management systems to scale your real estate business.',
  },
  {
    id: 'scaling-with-data',
    title: 'Scaling Your Brokerage with Cold Hard Data',
    category: 'Growth',
    author: 'David Vance',
    date: 'Oct 05, 2026',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    summary: 'Numbers don\'t lie, but they do hide secrets. Learn how to extract actionable intelligence from your CRM data to drive exponential growth.',
  }
];

export const getArticleById = (id: string) => articles.find(a => a.id === id);
