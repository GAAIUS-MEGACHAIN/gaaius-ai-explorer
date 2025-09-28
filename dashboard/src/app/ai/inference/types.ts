export interface Review {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Model {
  id: string;
  name: string;
  description: string;
  owner: string;
  endpoint: string;
  price: string;
  tags: string[];
  rating: number;
  reviews: Review[];
  usage: number;
  status: string;
}
