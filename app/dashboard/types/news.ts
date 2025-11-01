export interface NewsItem {
  title: string;
  description: string;
  url: string;
  source: string;
  image?: string;
}

export interface ApiResponse {
  status: string;
  results?: {
    title?: string;
    description?: string;
    link?: string;
    source_id?: string;
    source_name?: string;
    image_url?: string;
  }[];
}
