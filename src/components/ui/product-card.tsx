'use client';

import { Button } from '@/components/ui/button';
import { Product } from '@/data/products';
import Image from 'next/image';
import { useState } from 'react';
import { Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (value: number) => {
    const newQuantity = Math.max(1, Math.min(product.stock, value));
    setQuantity(newQuantity);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-48 w-full bg-gray-100">
        <Image
          src={`/images/products/${product.image}`}
          alt={product.name}
          width={300}
          height={200}
          className="object-cover h-full w-full"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = `https://placehold.co/300x200/FFFFFF/CCCCCC?text=${encodeURIComponent(product.name)}`;
            target.className = "object-contain h-full w-full p-4";
          }}
        />
        {product.discount && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{product.discount}%
          </div>
        )}
        <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs font-medium px-2 py-1 rounded">
          {product.category}
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <div className="flex items-center bg-amber-50 px-2 py-1 rounded">
              <Star className="h-4 w-4 text-amber-400 fill-current mr-1" />
              <span className="text-sm font-medium text-amber-800">{product.rating}</span>
            </div>
          </div>
          
          <p className="text-sm text-gray-500 mb-2">Producteur: {product.farmer}</p>
          
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>
          
          <div className="mb-4">
            {product.originalPrice ? (
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-green-600">
                  {product.price.toFixed(2)} €
                </span>
                <span className="text-sm text-gray-400 line-through">
                  {product.originalPrice.toFixed(2)} €
                </span>
                <span className="text-xs text-green-600 font-medium">
                  Économisez {((product.originalPrice - product.price) / product.originalPrice * 100).toFixed(0)}%
                </span>
              </div>
            ) : (
              <div className="text-lg font-bold text-green-600">
                {product.price.toFixed(2)} € / {product.unit}
              </div>
            )}
            <div className="text-sm text-gray-500 mt-1">
              <span>Stock: </span>
              <span className={`font-medium ${product.stock < 10 ? 'text-amber-600' : 'text-green-600'}`}>
                {product.stock} {product.unit}
              </span>
              {product.stock < 10 && product.stock > 0 && (
                <span className="ml-2 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                  Bientôt épuisé !
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-medium">Quantité :</div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleQuantityChange(quantity - 1)}
                disabled={quantity <= 1}
                className="w-8 h-8 p-0"
              >
                -
              </Button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleQuantityChange(quantity + 1)}
                disabled={quantity >= product.stock}
                className="w-8 h-8 p-0"
              >
                +
              </Button>
            </div>
          </div>
          
          <Button 
            onClick={() => onAddToCart(product, quantity)}
            className={`w-full ${product.stock > 0 ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-400 cursor-not-allowed'} transition-colors`}
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                Ajouter au panier
              </>
            ) : (
              'Rupture de stock'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
