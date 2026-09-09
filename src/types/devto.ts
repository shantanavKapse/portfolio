export interface DevToArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  canonical_url: string;
  slug: string;
  readable_publish_date: string;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[];
  public_reactions_count: number;
  comments_count: number;
  cover_image: string | null;
  social_image?: string;
}

