'use client';

import { useState, useEffect } from 'react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ui/product-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCart } from '@/hooks/use-cart';
import { Search } from 'lucide-react';

export default function MarchePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('tous');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const { addToCart } = useCart();
  const [isLoading, setIsLoading] = useState(true);

  // Get unique categories with counts
  const categories = ['tous', ...new Set(products.map(p => p.category))];
  const categoryCounts = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Filter products based on search and category
  useEffect(() => {
    setIsLoading(true);
    
    const filtered = products.filter(product => {
      const matchesSearch = searchTerm === '' || 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.farmer.toLowerCase().includes(searchTerm.toLowerCase());
        
      const matchesCategory = category === 'tous' || product.category === category;
      return matchesSearch && matchesCategory;
    });
    
    // Simulate loading for better UX
    const timer = setTimeout(() => {
      setFilteredProducts(filtered);
      setIsLoading(false);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchTerm, category]);

  const handleAddToCart = (product: typeof products[0], quantity: number) => {
    // S'assurer que toutes les propriétés requises sont présentes
    const cartItem = {
      id: product.id,
      name: product.name,
      price: typeof product.price === 'string' ? parseFloat(product.price) : product.price,
      description: product.description || '', // Assurez-vous que description est toujours une chaîne
      image: product.image,
      category: product.category,
      stock: product.stock || 0,
      unit: product.unit || 'unité',
      rating: product.rating || 0,
      farmer: product.farmer || 'Agriculteur inconnu',
      // Propriétés optionnelles
      originalPrice: product.originalPrice ? 
        (typeof product.originalPrice === 'string' ? 
          parseFloat(product.originalPrice) : 
          product.originalPrice) : 
        undefined,
      discount: product.discount
    };
    
    // Appeler addToCart avec l'objet complet et la quantité
    addToCart(cartItem, quantity);
    
    // Afficher une notification
    const event = new CustomEvent('show-toast', { 
      detail: { 
        message: `${quantity} ${product.name} ${quantity > 1 ? 'ont été ajoutés' : 'a été ajouté'} au panier`,
        type: 'success'
      } 
    });
    window.dispatchEvent(event);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setCategory('tous');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-900">Marché des Producteurs</h1>
        <p className="text-muted-foreground">Découvrez des produits frais et locaux directement des producteurs de votre région</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-2xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Rechercher des produits, producteurs, descriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>
        <div className="w-full md:w-auto">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full md:w-[200px] h-12">
              <SelectValue placeholder="Toutes les catégories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tous">
                <div className="flex justify-between w-full">
                  <span>Toutes les catégories</span>
                  <span className="text-muted-foreground text-xs">{products.length}</span>
                </div>
              </SelectItem>
              {categories
                .filter(cat => cat !== 'tous')
                .map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    <div className="flex justify-between w-full">
                      <span>{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                      <span className="text-muted-foreground text-xs">{categoryCounts[cat]}</span>
                    </div>
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
        {(searchTerm || category !== 'tous') && (
          <Button 
            variant="outline" 
            onClick={resetFilters}
            className="h-12 px-6"
          >
            Réinitialiser
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden animate-pulse">
              <div className="aspect-square bg-gray-100"></div>
              <div className="p-4">
                <div className="h-6 bg-gray-100 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-100 rounded w-1/2 mb-4"></div>
                <div className="h-10 bg-gray-100 rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit trouvé</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Nous n'avons trouvé aucun produit correspondant à votre recherche. Essayez d'autres termes ou réinitialisez les filtres.
          </p>
          <Button onClick={resetFilters} size="lg">
            Réinitialiser les filtres
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{filteredProducts.length}</span> produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
              {searchTerm && (
                <span> pour "{searchTerm}"</span>
              )}
              {category !== 'tous' && (
                <span> dans la catégorie "{category}"</span>
              )}
            </p>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Trier par :</span>
              <Select defaultValue="popular">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Populaire</SelectItem>
                  <SelectItem value="price-asc">Prix croissant</SelectItem>
                  <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  <SelectItem value="rating">Mieux notés</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart} 
              />
            ))}
          </div>
          
          {filteredProducts.length > 8 && (
            <div className="mt-10 flex justify-center">
              <Button variant="outline" className="px-8">
                Afficher plus de produits
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
