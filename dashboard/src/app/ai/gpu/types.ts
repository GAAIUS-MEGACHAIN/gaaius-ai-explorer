export interface GPU {
  id: string;
  name: string;
  provider: string;
  specs: string;
  pricePerHour: number;
  status: "available" | "rented" | "offline";
  rating: number;
  reviews: GPUReview[];
}

export interface GPUReview {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Rental {
  id: string;
  gpuId: string;
  user: string;
  start: string;
  end?: string;
  status: "active" | "completed" | "cancelled";
}
