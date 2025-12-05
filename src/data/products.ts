export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  unit: string;
  rating: number;
  discount?: number;
  farmer: string;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Pommes de terre',
    price: 3.50,
    description: 'Pommes de terre fraîches de saison',
    image: 'pomme_de_terre.jpg',
    category: 'légumes',
    stock: 150,
    unit: 'kg',
    rating: 4.8,
    farmer: 'Ferme de la Vallée'
  },
  {
    id: '2',
    name: 'Tomate',
    price: 2.80,
    originalPrice: 3.20,
    description: 'Tomates rouges et juteuses',
    image: 'tomate.jpg',
    category: 'légumes',
    stock: 85,
    unit: 'kg',
    rating: 4.5,
    discount: 12.5,
    farmer: 'Jardin Bio'
  },
  {
    id: '3',
    name: 'Oranges',
    price: 2.20,
    description: 'Oranges juteuses riches en vitamine C',
    image: 'orange.jpg',
    category: 'fruits',
    stock: 120,
    unit: 'kg',
    rating: 4.6,
    farmer: 'Vergers du Sud'
  },
  {
    id: '4',
    name: 'Poivrons',
    price: 4.00,
    description: 'Poivrons colorés et croquants',
    image: 'poivrons.jpg',
    category: 'légumes',
    stock: 60,
    unit: 'kg',
    rating: 4.4,
    farmer: 'Maraîchers Associés'
  },
  {
    id: '5',
    name: 'Bananes',
    price: 2.50,
    description: 'Bananes mûres à point',
    image: 'banane.jpg',
    category: 'fruits',
    stock: 90,
    unit: 'kg',
    rating: 4.7,
    farmer: 'Ferme Tropicale'
  },
  {
    id: '6',
    name: 'Pêches',
    price: 3.80,
    description: 'Pêches juteuses et parfumées',
    image: 'peches.jpg',
    category: 'fruits',
    stock: 45,
    unit: 'kg',
    rating: 4.3,
    farmer: 'Verger des Collines'
  },
  {
    id: '7',
    name: 'Oignons',
    price: 1.80,
    description: 'Oignons jaunes frais',
    image: 'oignons.jpg',
    category: 'légumes',
    stock: 200,
    unit: 'kg',
    rating: 4.2,
    farmer: 'Potager Bio'
  }
];
