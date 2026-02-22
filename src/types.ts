export type View = 'home' | 'menu' | 'checkout' | 'tracking' | 'seller';

export interface Store {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: string;
  deliveryTime: string;
  deliveryFee: string;
  image: string;
  tags: string[];
  promos: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface OrderStatus {
  step: 'confirmed' | 'preparing' | 'on-the-way' | 'arrived';
  estimatedArrival: string;
  rider: {
    name: string;
    rating: number;
    vehicle: string;
    image: string;
  };
}
