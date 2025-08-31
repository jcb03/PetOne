import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ServiceProviderCard } from "@/components/service-provider-card";
import { SearchInput } from "@/components/ui/search-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SERVICE_TYPES, CITIES } from "@/lib/constants";
import { Stethoscope, Scissors, Calendar, Shield } from "lucide-react";
import type { ServiceProvider } from "@shared/schema";

export default function Services() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedServiceType, setSelectedServiceType] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  const { data: providers, isLoading, error } = useQuery<ServiceProvider[]>({
    queryKey: ["/api/service-providers", { serviceType: selectedServiceType, location: selectedLocation, search: searchQuery }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedServiceType && selectedServiceType !== "all") params.append("serviceType", selectedServiceType);
      if (selectedLocation && selectedLocation !== "all") params.append("location", selectedLocation);
      if (searchQuery) params.append("search", searchQuery);
      
      const response = await fetch(`/api/service-providers?${params}`);
      if (!response.ok) throw new Error("Failed to fetch service providers");
      return response.json();
    },
  });

  const ServiceSkeleton = () => (
    <div className="space-y-3">
      <div className="flex items-center space-x-3">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
        <Skeleton className="h-6 w-16" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-3 w-3/4" />
      </div>
      <div className="flex justify-between items-center">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-24" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Services Overview */}
      <section className="gradient-hero text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-hero-title">
            Professional Pet Services
          </h1>
          <p className="text-xl opacity-90 mb-8" data-testid="text-hero-subtitle">
            Book trusted veterinarians and groomers near you
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold" data-testid="stat-vets">50+</div>
              <div className="opacity-90 text-sm">Veterinarians</div>
            </div>
            <div>
              <div className="text-2xl font-bold" data-testid="stat-groomers">100+</div>
              <div className="opacity-90 text-sm">Groomers</div>
            </div>
            <div>
              <div className="text-2xl font-bold" data-testid="stat-locations">25+</div>
              <div className="opacity-90 text-sm">Cities</div>
            </div>
            <div>
              <div className="text-2xl font-bold" data-testid="stat-bookings">1000+</div>
              <div className="opacity-90 text-sm">Monthly Bookings</div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow" data-testid="card-veterinary-services">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                    <Stethoscope className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Veterinary Care</h3>
                    <p className="text-muted-foreground">Professional medical care for your pets</p>
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1559190394-df5a28aab5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=250" 
                  alt="Veterinary care" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Consultation</span>
                    <span className="font-semibold">₹500-800</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vaccination</span>
                    <span className="font-semibold">₹300-600</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Health Checkup</span>
                    <span className="font-semibold">₹800-1200</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow" data-testid="card-grooming-services">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mr-4">
                    <Scissors className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Pet Grooming</h3>
                    <p className="text-muted-foreground">Professional grooming and styling services</p>
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=250" 
                  alt="Pet grooming services" 
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Basic Grooming</span>
                    <span className="font-semibold">₹800-1200</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Full Service</span>
                    <span className="font-semibold">₹1500-2500</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Premium Spa</span>
                    <span className="font-semibold">₹2500-4000</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-providers-title">
            Find Service Providers
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            Book appointments with verified professionals in your area
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search by name, specialization..."
                data-testid="input-search-providers"
              />
            </div>
            <Select value={selectedServiceType} onValueChange={setSelectedServiceType}>
              <SelectTrigger className="w-full lg:w-[200px]" data-testid="select-service-type">
                <SelectValue placeholder="All Services" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="option-all-services">All Services</SelectItem>
                {SERVICE_TYPES.map((service) => (
                  <SelectItem 
                    key={service.value} 
                    value={service.value}
                    data-testid={`option-service-${service.value}`}
                  >
                    {service.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full lg:w-[180px]" data-testid="select-provider-location">
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="option-all-provider-locations">All Locations</SelectItem>
                {CITIES.map((city) => (
                  <SelectItem 
                    key={city} 
                    value={city}
                    data-testid={`option-provider-location-${city.toLowerCase()}`}
                  >
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {error && (
          <div className="text-center py-12">
            <p className="text-destructive" data-testid="text-error">
              Failed to load service providers. Please try again.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <ServiceSkeleton />
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {providers && providers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <Calendar className="h-12 w-12 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg mb-2" data-testid="text-no-providers">
              No service providers found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search criteria or location filter.
            </p>
          </div>
        )}

        {providers && providers.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map((provider) => (
                <ServiceProviderCard key={provider.id} provider={provider} />
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground" data-testid="text-providers-count">
                Showing {providers.length} service providers
              </p>
            </div>
          </>
        )}

        {/* Booking Benefits */}
        <section className="mt-16 bg-card rounded-lg p-8 border">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center" data-testid="text-benefits-title">
            Why Book Through PetOne?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Verified Professionals</h3>
              <p className="text-sm text-muted-foreground">All service providers are licensed and background verified</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Easy Booking</h3>
              <p className="text-sm text-muted-foreground">Book appointments online with instant confirmation</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Quality Assured</h3>
              <p className="text-sm text-muted-foreground">Satisfaction guaranteed with professional service standards</p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
