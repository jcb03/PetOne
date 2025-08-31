import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 ${
          i < Math.floor(rating) 
            ? "text-yellow-400 fill-current" 
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card className="group hover:shadow-lg transition-shadow overflow-hidden" data-testid={`card-product-${product.id}`}>
      <div className="aspect-square overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          data-testid={`img-product-${product.id}`}
        />
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-sm line-clamp-2" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <Badge variant="secondary" className="text-xs" data-testid={`badge-product-category-${product.id}`}>
            {product.category}
          </Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-2" data-testid={`text-product-brand-${product.id}`}>
          {product.brand}
        </p>
        
        <div className="flex items-center mb-3">
          <div className="flex">
            {renderStars(parseFloat(product.rating || "0"))}
          </div>
          <span className="text-xs text-muted-foreground ml-1" data-testid={`text-product-reviews-${product.id}`}>
            ({product.reviewCount})
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
            ₹{parseFloat(product.price).toLocaleString()}
          </span>
          <Button 
            size="sm" 
            onClick={handleAddToCart}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
