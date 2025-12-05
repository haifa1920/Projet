
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, ShoppingCart, CheckCircle, Star, Leaf, Plus, Upload } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useProStatus } from '@/context/pro-status-context';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';


const PlantPlaceholder = ({className}: {className?: string}) => (
    <div className={cn("w-full h-full bg-secondary flex items-center justify-center", className)}>
        <Leaf className="w-16 h-16 text-muted-foreground" />
    </div>
);

import { products } from '@/data/products';

// Mapper les produits pour ajouter la propriété hint si nécessaire
const marketplaceProducts = products.map(product => ({
  ...product,
  hint: product.name.toLowerCase().split(' ')[0], // Crée un hint basé sur le premier mot du nom
}));

const farmerProduce = [
    { name: 'Dattes Deglet Nour (1kg)', farmer: 'Mohamed Ben Ali', price: 25.0, location: 'Tozeur', image: null, hint: 'dattes tunisiennes' },
    { name: 'Huile d\'Olive Vierge Extra (1L)', farmer: 'Fatma Khemiri', price: 35.0, unit: '/L', location: 'Sfax', image: null, hint: 'huile d\'olive' },
    { name: 'Grenades (1kg)', farmer: 'Ali Hammami', price: 4.5, location: 'Nabeul', image: null, hint: 'grenades' },
    { name: 'Figues de Barbarie (1kg)', farmer: 'Leila Trabelsi', price: 3.8, location: 'Zaghouan', image: null, hint: 'figues de barbarie' },
];

export default function MarketplacePage() {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const { isPro } = useProStatus();
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');

  // Filtrer les produits en fonction de la recherche et de la catégorie
  const filteredProducts = marketplaceProducts.filter(product => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = product.name.toLowerCase().includes(searchLower) ||
                         (product.hint && product.hint.toLowerCase().includes(searchLower));
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });


  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast({
        title: "Added to Cart",
        description: `${product.name} has been successfully added.`,
        action: <CheckCircle className="text-green-500" />
    })
  }

  return (
    <>
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold font-headline">Marché Agricole</h1>
        <p className="text-muted-foreground">Achetez des produits frais ou vendez votre récolte directement aux acheteurs.</p>
      </header>

      <Tabs defaultValue="inputs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <TabsList>
                <TabsTrigger value="inputs">Acheter des Produits</TabsTrigger>
                <TabsTrigger value="produce">Vos Produits</TabsTrigger>
            </TabsList>
             <div className="flex gap-2 w-full md:w-auto">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    placeholder="Rechercher des produits..." 
                    className="pl-10" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Toutes catégories" />
                  </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="all">Toutes les catégories</SelectItem>
                      <SelectItem value="fruits">Fruits</SelectItem>
                      <SelectItem value="légumes">Légumes</SelectItem>
                  </SelectContent>
                </Select>
            </div>
        </div>

        <TabsContent value="inputs" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                <Card key={product.id} className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div className="relative aspect-square">
                        {product.image ? (
                          <div className="relative h-40 w-full">
                            <Image
                              src={`/images/products/${product.image}`}
                              alt={product.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                            />
                          </div>
                        ) : (
                          <PlantPlaceholder className="h-40 group-hover:scale-110 transition-transform duration-500 ease-in-out" />
                        )}
                        {product.discount && (
                          <Badge className="absolute top-2 right-2 bg-red-500 text-white">
                            -{product.discount}%
                          </Badge>
                        )}
                        <Badge variant="secondary" className="absolute top-2 left-2">
                          {product.category}
                        </Badge>
                    </div>
                    <CardContent className="pt-4 flex-grow flex flex-col">
                    <h3 className="font-semibold font-headline text-lg flex-grow">{product.name}</h3>
                    <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-1 text-amber-500">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-sm font-bold text-foreground">{product.rating}</span>
                        </div>
                        <div className="text-right">
                             {product.originalPrice && <p className="text-sm text-muted-foreground line-through">UGX {product.originalPrice.toLocaleString()}</p>}
                            <p className="font-bold text-lg text-primary">{product.price.toFixed(2)} TND</p>
                        </div>
                    </div>
                    </CardContent>
                    <CardFooter className="p-4">
                    <Button className="w-full" onClick={() => handleAddToCart(product)}>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Ajouter au panier
                    </Button>
                    </CardFooter>
                </Card>
                ))}
            </div>
        </TabsContent>
        <TabsContent value="produce" className="mt-6">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>Produits des Agriculteurs</CardTitle>
                            <CardDescription>Produits listés directement par les agriculteurs. Contactez-les pour négocier.</CardDescription>
                        </div>
                         {isPro && (
                            <Button onClick={() => setIsProductModalOpen(true)}><Plus className="mr-2"/> Vendre vos produits</Button>
                         )}
                    </div>
                </CardHeader>
                <CardContent>
                    {isPro ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {farmerProduce.map((product) => (
                            <Card key={product.name} className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                                <div className="relative aspect-square">
                                    <PlantPlaceholder className="group-hover:scale-110 transition-transform duration-500 ease-in-out"/>
                                    <Badge variant="secondary" className="absolute bottom-2 left-2 bg-background/70 backdrop-blur-sm">{product.location}</Badge>
                                </div>
                                <CardContent className="pt-4 flex-grow flex flex-col">
                                <p className="text-xs text-muted-foreground">Vendu par {product.farmer}</p>
                                <h3 className="font-semibold font-headline text-lg flex-grow">{product.name}</h3>
                                <div className="flex justify-between items-center mt-2">
                                    <p className="font-bold text-lg text-primary">{product.price.toFixed(2)} TND{product.unit ? product.unit : ''}</p>
                                </div>
                                </CardContent>
                                <CardFooter className="p-4">
                                <Button className="w-full" variant="outline">
                                    Contacter l'agriculteur
                                </Button>
                                </CardFooter>
                            </Card>
                            ))}
                        </div>
                    ) : (
                         <div className="text-center p-8 border-dashed border-2 rounded-lg">
                            <h3 className="text-xl font-semibold mb-2">Vendez vos produits directement</h3>
                            <p className="mb-4 text-muted-foreground max-w-md mx-auto">Cette fonctionnalité est réservée aux abonnés Pro. Passez à la version Pro pour vendre votre récolte et vous connecter à un réseau d'acheteurs vérifiés.</p>
                            <Button>
                                <Star className="mr-2 h-4 w-4" />
                                Passer à Pro
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>

     <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
        <DialogContent className="sm:max-w-lg">
            <DialogHeader>
                <DialogTitle>Vendre vos produits</DialogTitle>
                <DialogDescription>
                    Remplissez le formulaire ci-dessous. Votre annonce sera examinée par un administrateur avant d'être publiée.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-6 py-4">
                <div className="space-y-2">
                    <Label htmlFor="prod-name">Nom du produit</Label>
                    <Input id="prod-name" placeholder="ex: Tomates fraîches (1kg)" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="prod-category">Catégorie</Label>
                        <Input id="prod-category" placeholder="ex: Fruits, Légumes, etc." />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="prod-price">Prix (TND)</Label>
                        <Input id="prod-price" type="number" step="0.01" placeholder="ex: 3.50" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="prod-desc">Description</Label>
                    <Textarea id="prod-desc" placeholder="Add details about your produce, like grade, harvest date, location, etc." />
                </div>
                <div className="space-y-2">
                     <Label>Product Photo</Label>
                    <div className="p-6 border-2 border-dashed rounded-lg text-center cursor-pointer hover:border-primary">
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground"/>
                        <p className="mt-2 text-sm text-muted-foreground">Drag & drop or click to upload</p>
                    </div>
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setIsProductModalOpen(false)}>Cancel</Button>
                <Button type="submit" onClick={() => {
                    setIsProductModalOpen(false);
                    toast({title: "Product Submitted!", description: "Your produce has been submitted for review."});
                }}>Submit for Review</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
    </>
  );
}
