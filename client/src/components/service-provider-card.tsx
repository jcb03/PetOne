import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Clock } from "lucide-react";
import { VerificationBadge } from "@/components/verification-badge";
import { BookingModal } from "@/components/modals/booking-modal";
import { useState } from "react";
import type { ServiceProvider } from "@shared/schema";

interface ServiceProviderCardProps {
  provider: ServiceProvider;
}

export function ServiceProviderCard({ provider }: ServiceProviderCardProps) {
  const [showBookingModal, setShowBookingModal] = useState(false);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <>
      <Card className="group hover:shadow-lg transition-shadow" data-testid={`card-provider-${provider.id}`}>
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-accent to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg mr-3">
              {getInitials(provider.name)}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold" data-testid={`text-provider-name-${provider.id}`}>
                {provider.name}
              </h4>
              <p className="text-sm text-muted-foreground" data-testid={`text-provider-title-${provider.id}`}>
                {provider.title}
              </p>
            </div>
            <VerificationBadge verified={provider.verified || false} />
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm">
              <MapPin className="text-muted-foreground mr-2 h-4 w-4" />
              <span data-testid={`text-provider-location-${provider.id}`}>{provider.location}</span>
            </div>
            <div className="flex items-center text-sm">
              <Star className="text-yellow-400 mr-2 h-4 w-4 fill-current" />
              <span data-testid={`text-provider-rating-${provider.id}`}>
                {provider.rating} ({provider.reviewCount} reviews)
              </span>
            </div>
            <div className="flex items-center text-sm">
              <Clock className="text-muted-foreground mr-2 h-4 w-4" />
              <span data-testid={`text-provider-availability-${provider.id}`}>{provider.availability}</span>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-muted-foreground mb-2">Services:</p>
            <div className="flex flex-wrap gap-1">
              {(provider.services || []).map((service, index) => (
                <Badge key={index} variant="outline" className="text-xs" data-testid={`badge-provider-service-${provider.id}-${index}`}>
                  {service}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-muted-foreground" data-testid={`text-provider-price-range-${provider.id}`}>
              {provider.priceRange}
            </span>
            <Button 
              onClick={() => setShowBookingModal(true)}
              data-testid={`button-book-service-${provider.id}`}
            >
              Book {provider.title.includes('Vet') ? 'Consultation' : 'Service'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        provider={provider}
      />
    </>
  );
}
