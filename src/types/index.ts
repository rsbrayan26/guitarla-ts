export type Guitar = {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
  quantity?: number | 0;
};

export type CartItem = Guitar & {
  quantity: number;
};
