import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, User, Heart } from "lucide-react";
import { VerificationBadge } from "@/components/verification-badge";
import { ContactSellerModal } from "@/components/modals/contact-seller-modal";
import { useState } from "react";
import type { Pet } from "@shared/schema";

interface PetCardProps {
  pet: Pet;
}

export function PetCard({ pet }: PetCardProps) {
  const [showContactModal, setShowContactModal] = useState(false);

  const getSellerTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      licensed_breeder: "Licensed Breeder",
      certified_breeder: "Certified Breeder",
      specialist: "Specialist"
    };
    return types[type] || type;
  };

  return (
    <>
      <Card className="group hover:shadow-lg transition-shadow overflow-hidden" data-testid={`card-pet-${pet.id}`}>
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={pet.imageUrl}
            alt={`${pet.breed} - ${pet.name}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            data-testid={`img-pet-${pet.id}`}
          />
        </div>
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-semibold mb-1" data-testid={`text-pet-breed-${pet.id}`}>
                {pet.breed}
              </h3>
              <p className="text-sm text-muted-foreground" data-testid={`text-pet-details-${pet.id}`}>
                {pet.age} • {pet.gender}
              </p>
            </div>
            <VerificationBadge verified={true} />
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm">
              <MapPin className="text-muted-foreground mr-2 h-4 w-4" />
              <span data-testid={`text-pet-location-${pet.id}`}>{pet.location}</span>
            </div>
            <div className="flex items-center text-sm">
              <User className="text-muted-foreground mr-2 h-4 w-4" />
              <span data-testid={`text-pet-seller-type-${pet.id}`}>{getSellerTypeLabel(pet.sellerType)}</span>
            </div>
            {pet.healthGuarantee && (
              <div className="flex items-center text-sm">
                <Heart className="text-muted-foreground mr-2 h-4 w-4" />
                <span data-testid={`text-pet-health-guarantee-${pet.id}`}>Health Guaranteed</span>
              </div>
            )}
          </div>

          {pet.certifications && pet.certifications.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {pet.certifications.map((cert, index) => (
                  <Badge key={index} variant="outline" className="text-xs" data-testid={`badge-pet-certification-${pet.id}-${index}`}>
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-primary" data-testid={`text-pet-price-${pet.id}`}>
              ₹{parseFloat(pet.price).toLocaleString()}
            </span>
            <Button 
              onClick={() => setShowContactModal(true)}
              data-testid={`button-contact-seller-${pet.id}`}
            >
              Contact Seller
            </Button>
          </div>
        </CardContent>
      </Card>

      <ContactSellerModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        pet={pet}
      />
    </>
  );
}
