import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Shield, Heart, Truck, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
              India's Trusted Pet Marketplace
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90" data-testid="text-hero-subtitle">
              Buy products, find pets, book services, and support shelters - all in one platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-gray-100"
                  data-testid="button-shop-products"
                >
                  Shop Products
                </Button>
              </Link>
              <Link href="/pets">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary"
                  data-testid="button-find-pets"
                >
                  Find Pets
                </Button>
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold" data-testid="stat-products">5000+</div>
                <div className="opacity-90">Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold" data-testid="stat-sellers">200+</div>
                <div className="opacity-90">Verified Sellers</div>
              </div>
              <div>
                <div className="text-3xl font-bold" data-testid="stat-providers">150+</div>
                <div className="opacity-90">Service Providers</div>
              </div>
              <div>
                <div className="text-3xl font-bold" data-testid="stat-shelters">50+</div>
                <div className="opacity-90">Partner Shelters</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-trust-verified">
                100% Verified Sellers
              </h3>
              <p className="text-muted-foreground">
                All pet sellers are government licensed and verified
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-trust-welfare">
                Animal Welfare First
              </h3>
              <p className="text-muted-foreground">
                Supporting ethical practices and animal welfare
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-trust-delivery">
                Pan-India Delivery
              </h3>
              <p className="text-muted-foreground">
                Safe and secure delivery across all states
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-categories-title">
              Explore Our Platform
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything your pet needs in one place
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/products">
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group" data-testid="card-category-products">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                    alt="Pet Products"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">Pet Products</h3>
                  <p className="text-muted-foreground">Food, toys, accessories & more</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/pets">
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group" data-testid="card-category-pets">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                    alt="Find Pets"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">Find Pets</h3>
                  <p className="text-muted-foreground">Connect with verified sellers</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/services">
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group" data-testid="card-category-services">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1559190394-df5a28aab5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                    alt="Pet Services"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">Pet Services</h3>
                  <p className="text-muted-foreground">Vets, groomers & training</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/donate">
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group" data-testid="card-category-donate">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                    alt="Donate to Shelters"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">Support Shelters</h3>
                  <p className="text-muted-foreground">Help animals in need</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-testimonials-title">
              What Our Users Say
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card data-testid="card-testimonial-1">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "Found the perfect Golden Retriever puppy for my family. The verification process gave me confidence in the seller."
                </p>
                <div className="font-semibold">Priya Sharma</div>
                <div className="text-sm text-muted-foreground">Mumbai</div>
              </CardContent>
            </Card>

            <Card data-testid="card-testimonial-2">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "Great quality pet food at competitive prices. Fast delivery and excellent customer service."
                </p>
                <div className="font-semibold">Rahul Kumar</div>
                <div className="text-sm text-muted-foreground">Delhi</div>
              </CardContent>
            </Card>

            <Card data-testid="card-testimonial-3">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "Booked a vet appointment online easily. The doctor was professional and my cat received excellent care."
                </p>
                <div className="font-semibold">Anjali Patel</div>
                <div className="text-sm text-muted-foreground">Bangalore</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
