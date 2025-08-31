import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DonationCard } from "@/components/donation-card";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Shield, Users, TrendingUp } from "lucide-react";
import { CITIES } from "@/lib/constants";
import type { Shelter } from "@shared/schema";

export default function Donate() {
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  const { data: allShelters, isLoading, error } = useQuery<Shelter[]>({
    queryKey: ["/api/shelters"],
    queryFn: async () => {
      const response = await fetch("/api/shelters");
      if (!response.ok) throw new Error("Failed to fetch shelters");
      return response.json();
    },
  });

  // Filter shelters by location
  const shelters = allShelters?.filter(shelter => {
    if (!selectedLocation || selectedLocation === "all") return true;
    return shelter.location.toLowerCase().includes(selectedLocation.toLowerCase());
  });

  // Calculate total impact stats
  const totalStats = shelters?.reduce(
    (acc, shelter) => {
      if (shelter.impactStats) {
        acc.animalsRescued += shelter.impactStats.animalsRescued;
        acc.treatmentsProvided += shelter.impactStats.treatmentsProvided;
        acc.adoptions += shelter.impactStats.adoptions;
      }
      acc.fundsRaised += parseFloat(shelter.raisedAmount || "0");
      return acc;
    },
    { animalsRescued: 0, treatmentsProvided: 0, adoptions: 0, fundsRaised: 0 }
  ) || { animalsRescued: 0, treatmentsProvided: 0, adoptions: 0, fundsRaised: 0 };

  const ShelterSkeleton = () => (
    <div className="space-y-3">
      <Skeleton className="h-48 w-full" />
      <div className="space-y-2">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-2 w-full" />
        <div className="flex justify-between">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
      <Skeleton className="h-9 w-full" />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="gradient-hero text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-hero-title">
            Support Animal Welfare
          </h1>
          <p className="text-xl opacity-90 mb-8" data-testid="text-hero-subtitle">
            Help government-verified shelters care for animals in need
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold" data-testid="stat-total-rescued">{totalStats.animalsRescued}</div>
              <div className="opacity-90">Animals Rescued</div>
            </div>
            <div>
              <div className="text-3xl font-bold" data-testid="stat-total-treatments">{totalStats.treatmentsProvided}</div>
              <div className="opacity-90">Treatments Given</div>
            </div>
            <div>
              <div className="text-3xl font-bold" data-testid="stat-total-adoptions">{totalStats.adoptions}</div>
              <div className="opacity-90">Successful Adoptions</div>
            </div>
            <div>
              <div className="text-3xl font-bold" data-testid="stat-total-funds">₹{totalStats.fundsRaised.toLocaleString()}</div>
              <div className="opacity-90">Funds Raised</div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact & Transparency */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-impact-title">
              Your Impact Matters
            </h2>
            <p className="text-muted-foreground text-lg">
              See exactly how your donations are making a difference
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            <Card data-testid="card-impact-rescue">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">Animal Rescue</h3>
                <p className="text-sm text-muted-foreground">Every ₹500 helps rescue and rehabilitate one street animal</p>
              </CardContent>
            </Card>
            
            <Card data-testid="card-impact-medical">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">Medical Care</h3>
                <p className="text-sm text-muted-foreground">₹1000 provides essential medical treatment and vaccines</p>
              </CardContent>
            </Card>
            
            <Card data-testid="card-impact-shelter">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Shelter Care</h3>
                <p className="text-sm text-muted-foreground">₹2500 covers food and shelter for one animal per month</p>
              </CardContent>
            </Card>
            
            <Card data-testid="card-impact-adoption">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-semibold mb-2">Adoption Programs</h3>
                <p className="text-sm text-muted-foreground">₹5000 helps find loving homes through adoption drives</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="text-shelters-title">
            Verified Animal Shelters
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            Support government-verified shelters making a real difference
          </p>
          
          <div className="flex justify-center mb-6">
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full sm:w-[300px]" data-testid="select-location">
                <SelectValue placeholder="Filter by Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" data-testid="option-all-locations">All Locations</SelectItem>
                {CITIES.map((city) => (
                  <SelectItem 
                    key={city.value} 
                    value={city.value}
                    data-testid={`option-location-${city.value}`}
                  >
                    {city.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {error && (
          <div className="text-center py-12">
            <p className="text-destructive" data-testid="text-error">
              Failed to load shelters. Please try again.
            </p>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[...Array(4)].map((_, i) => (
              <ShelterSkeleton key={i} />
            ))}
          </div>
        )}

        {shelters && shelters.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <Heart className="h-12 w-12 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-lg mb-2" data-testid="text-no-shelters">
              {selectedLocation && selectedLocation !== "all" 
                ? `No shelters found in ${CITIES.find(c => c.value === selectedLocation)?.label || selectedLocation}`
                : "No shelters available"
              }
            </p>
            <p className="text-sm text-muted-foreground">
              {selectedLocation && selectedLocation !== "all" 
                ? "Try selecting a different location or check back later."
                : "Please check back later for verified shelter listings."
              }
            </p>
          </div>
        )}

        {shelters && shelters.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {shelters.map((shelter) => (
                <DonationCard key={shelter.id} shelter={shelter} />
              ))}
            </div>

            {/* Overall Progress */}
            <Card className="mb-8" data-testid="card-overall-progress">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4 text-center">
                  Community Impact This Month
                </h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary mb-1" data-testid="text-month-rescued">
                      {totalStats.animalsRescued}
                    </div>
                    <div className="text-sm text-muted-foreground">Animals Rescued</div>
                    <Progress value={85} className="mt-2" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent mb-1" data-testid="text-month-treatments">
                      {totalStats.treatmentsProvided}
                    </div>
                    <div className="text-sm text-muted-foreground">Treatments Provided</div>
                    <Progress value={72} className="mt-2" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1" data-testid="text-month-adoptions">
                      {totalStats.adoptions}
                    </div>
                    <div className="text-sm text-muted-foreground">Successful Adoptions</div>
                    <Progress value={68} className="mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <p className="text-muted-foreground" data-testid="text-shelters-count">
                Supporting {shelters.length} verified animal shelters across India
              </p>
            </div>
          </>
        )}

        {/* Donation Benefits */}
        <section className="mt-16 bg-card rounded-lg p-8 border">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center" data-testid="text-benefits-title">
            Donation Benefits
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">Tax Deductible</h3>
              <p className="text-sm text-muted-foreground">All donations are tax deductible under Section 80G</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">100% Transparency</h3>
              <p className="text-sm text-muted-foreground">Track exactly how your donation is being used</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Direct Impact</h3>
              <p className="text-sm text-muted-foreground">Funds go directly to verified shelters and animal care</p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
