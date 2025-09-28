export interface StorageNode {
  id: string;
  name: string;
  capacity: number;
  used: number;
  status: "online" | "offline";
  pricePerGB: number;
  rating: number;
  reviews: StorageReview[];
}

export interface StorageReview {
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface StorageDeal {
  id: string;
  nodeId: string;
  user: string;
  size: number;
  start: string;
  end?: string;
  status: "active" | "completed" | "cancelled";
}

// --- Added for modular AI storage/compute marketplace ---
export interface StorageOfferFormProps {
  onOffer: (form: StorageOfferFormState) => void;
}

export interface StorageOfferFormState {
  provider: string;
  capacity: number;
  price: number;
  location: string;
  redundancy: string;
  compliance: string[];
  tags: string[];
  description: string;
}

export interface StorageMarketplaceTableProps {
  offers: Array<{
    id: string;
    provider: string;
    capacity: number;
    price: number;
    location: string;
    redundancy: string;
  }>;
  onSelect: (offer: {
    id: string;
    provider: string;
    capacity: number;
    price: number;
    location: string;
    redundancy: string;
  }) => void;
}

export interface StorageOfferDetailsModalProps {
  offer: {
    id: string;
    provider: string;
    capacity: number;
    price: number;
    location: string;
    redundancy: string;
    compliance?: string[];
    tags?: string[];
    description?: string;
  };
  onClose: () => void;
}
