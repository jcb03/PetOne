import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { useCart } from "@/hooks/use-cart";
import { ShoppingCart, User, Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const [location] = useLocation();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const [searchQuery, setSearchQuery] = useState("");

  const navigation = [
    { name: "Products", href: "/products" },
    { name: "Pets", href: "/pets" },
    { name: "Services", href: "/services" },
    { name: "Donate", href: "/donate" },
  ];

  const MobileNav = () => (
    <div className="flex flex-col space-y-4 p-4">
      {navigation.map((item) => (
        <Link key={item.name} href={item.href}>
          <Button 
            variant={location === item.href ? "default" : "ghost"} 
            className="w-full justify-start"
            data-testid={`nav-link-${item.name.toLowerCase()}`}
          >
            {item.name}
          </Button>
        </Link>
      ))}
      <Button className="w-full" data-testid="button-signin-mobile">
        <User className="mr-2 h-4 w-4" />
        Sign In
      </Button>
    </div>
  );

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">🐾</span>
              </div>
              <span className="text-2xl font-bold text-foreground">PetOne</span>
            </Link>
            
            <nav className="hidden md:flex space-x-6">
              {navigation.map((item) => (
                <Link key={item.name} href={item.href}>
                  <Button 
                    variant={location === item.href ? "default" : "ghost"}
                    data-testid={`nav-link-${item.name.toLowerCase()}`}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <SearchInput 
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search pets, products, services..."
                className="w-80"
                data-testid="input-search"
              />
            </div>
            
            <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span 
                  className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center"
                  data-testid="text-cart-count"
                >
                  {totalItems}
                </span>
              )}
            </Button>
            
            <Button className="hidden md:flex" data-testid="button-signin">
              <User className="mr-2 h-4 w-4" />
              Sign In
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="mb-6">
                  <SearchInput 
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search..."
                    data-testid="input-search-mobile"
                  />
                </div>
                <MobileNav />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
