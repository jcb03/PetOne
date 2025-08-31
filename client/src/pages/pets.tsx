import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PetCard } from "@/components/pet-card";
import { SearchInput } from "@/components/ui/search-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { PET_SPECIES, CITIES } from "@/lib/constants";
import { Heart, Shield, Truck } from "lucide-react";
import type { Pet } from "@shared/schema";

export default function Pets() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  const { data: pets, isLoading, error } = useQuery<Pet[]>({
    queryKey: ["/api/pets", { species: selectedSpecies, location: selectedLocation, search: searchQuery }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedSpecies && selectedSpecies !== "all") params.append("species", selectedSpecies);
      if (selectedLocation && selectedLocation !== "all") params.append("location", selectedLocation);
      if (searchQuery) params.append("search", searchQuery);
      
      const response = await fetch(`/api/pets?${params}`);
      if (!response.ok) throw new Error("Failed to fetch pets");
      return response.json();
    },
  });

  const PetSkeleton = () => (
    <div className="space-y-3">
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-9 w-24" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Trust Banner */}
      <section className="bg-muted/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                <Shield className="h-5 w-5 text-secondary" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm" data-testid="text-trust-verified-sellers">100% Verified Sellers</div>
                <div className="text-xs text-muted-foreground">Government licensed</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                <Heart className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm" data-testid="text-trust-health-guarantee">Health Guaranteed</div>
                <div className="text-xs text-muted-foreground">Ethical breeding practices</div>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-sm" data-testid="text-trust-safe-transport">Safe Transport</div>
                <div className="text-xs text-muted-foreground">Professional pet delivery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="text-page-title">
            Find Your Perfect Pet
          </h1>
          <p className="text-muted-foreground text-lg mb-6">
            Connect with verified sellers for healthy, happy pets
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1">
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search pets, breeds..."
                data-testid="input-search-pets"
              />
            </div>
            <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
              <SelectTrigger className="w-full lg:w-[180px]" data-testid="select-species">
                <SelectValue placeholder="All Species" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="option-all-species">All Species</SelectItem>
                {PET_SPECIES.map((species) => (
                  <SelectItem 
                    key={species.value} 
                    value={species.value}
                    data-testid={`option-species-${species.value}`}
                  >
                    {species.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full lg:w-[180px]" data-testid="select-location">
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="option-all-locations">All Locations</SelectItem>
                {CITIES.map((city) => (
                  <SelectItem 
                    key={city} 
                    value={city}
                    data-testid={`option-location-${city.toLowerCase()}`}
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
              Failed to load pets. Please try again.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <PetSkeleton key={i} />
            ))}
          </div>
        )}

        {pets && pets.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <Heart className="h-12 w-12 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg mb-2" data-testid="text-no-pets">
              No pets found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search criteria or check back later for new listings.
            </p>
          </div>
        )}

        {pets && pets.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground" data-testid="text-results-count">
                Showing {pets.length} pets
              </p>
            </div>
          </>
        )}

        {/* Safety Guidelines */}
        <section className="mt-16 bg-muted/30 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center" data-testid="text-safety-title">
            Pet Buying Guidelines
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3 text-foreground">Before You Buy</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Always meet the pet in person before purchase</li>
                <li>• Verify seller credentials and certifications</li>
                <li>• Ask for health certificates and vaccination records</li>
                <li>• Understand the pet's care requirements</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-foreground">Safety First</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Never pay without seeing the pet</li>
                <li>• Report suspicious sellers immediately</li>
                <li>• Use secure payment methods</li>
                <li>• Keep all documentation for records</li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
