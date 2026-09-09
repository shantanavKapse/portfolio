import { DevToArticle } from '@/types/devto';

export const FALLBACK_ARTICLES: DevToArticle[] = [
  {
    id: 4497246,
    title: 'Multi-Agent Design Patterns: Beyond Sequential Chains',
    description: 'When engineers build their first LLM application, the journey almost always starts with a linear chain. Here is why and how to move to multi-agent architectures.',
    url: 'https://dev.to/shantanavkapse73/multi-agent-design-patterns-beyond-sequential-chains-563p',
    canonical_url: 'https://dev.to/shantanavkapse73/multi-agent-design-patterns-beyond-sequential-chains-563p',
    slug: 'multi-agent-design-patterns-beyond-sequential-chains-563p',
    readable_publish_date: 'Aug 27',
    published_at: '2026-08-27T09:01:28Z',
    reading_time_minutes: 6,
    tag_list: ['ai', 'architecture', 'llm', 'agents'],
    public_reactions_count: 5,
    comments_count: 2,
    cover_image: 'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F47z799nfl9pm2t40mhcf.png',
  },
  {
    id: 4420196,
    title: 'Building an Autonomous AI Agent: From Messy Client Artifacts to Live Prototypes',
    description: 'Designing autonomous workflows capable of parsing unstructured client specifications and converting them into production-ready functional prototypes.',
    url: 'https://dev.to/shantanavkapse73/building-an-autonomous-ai-agent-from-messy-client-artifacts-to-live-prototypes-3jj6',
    canonical_url: 'https://dev.to/shantanavkapse73/building-an-autonomous-ai-agent-from-messy-client-artifacts-to-live-prototypes-3jj6',
    slug: 'building-an-autonomous-ai-agent-from-messy-client-artifacts-to-live-prototypes-3jj6',
    readable_publish_date: 'Aug 20',
    published_at: '2026-08-20T10:00:00Z',
    reading_time_minutes: 8,
    tag_list: ['ai', 'automation', 'agents', 'architecture'],
    public_reactions_count: 8,
    comments_count: 1,
    cover_image: 'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fccpcpjqivaigoda3wqgi.jpg',
  },
  {
    id: 4354269,
    title: 'Building Real-Time Dictation from Scratch: Escaping the Offline Trap',
    description: 'Architecting ultra-low latency audio streaming pipelines and speech-to-text systems without falling into common buffer and blocking traps.',
    url: 'https://dev.to/shantanavkapse73/building-real-time-dictation-from-scratch-escaping-the-offline-trap-l14',
    canonical_url: 'https://dev.to/shantanavkapse73/building-real-time-dictation-from-scratch-escaping-the-offline-trap-l14',
    slug: 'building-real-time-dictation-from-scratch-escaping-the-offline-trap-l14',
    readable_publish_date: 'Jul 29',
    published_at: '2026-07-29T11:15:00Z',
    reading_time_minutes: 7,
    tag_list: ['webrtc', 'websockets', 'audio', 'python'],
    public_reactions_count: 11,
    comments_count: 2,
    cover_image: 'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2F2vxnez7vdan6suuhr19g.png',
  },
];

export async function getDevToArticles(
  username: string = 'shantanavkapse73',
  limit: number = 4
): Promise<DevToArticle[]> {
  try {
    const res = await fetch(
      `https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=${limit}`,
      {
        next: { revalidate: 3600 },
        headers: {
          Accept: 'application/json',
          'User-Agent': 'portfolio-devto-client',
        },
      }
    );

    if (!res.ok) {
      console.warn(`Dev.to API returned status ${res.status}, using fallback data.`);
      return FALLBACK_ARTICLES.slice(0, limit);
    }

    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return data.slice(0, limit);
    }

    return FALLBACK_ARTICLES.slice(0, limit);
  } catch (error) {
    console.warn('Unable to reach Dev.to API, using fallback data:', error);
    return FALLBACK_ARTICLES.slice(0, limit);
  }
}

