import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { VerificationBadge } from "@/components/verification-badge";
import { DonationModal } from "@/components/modals/donation-modal";
import { useState } from "react";
import type { Shelter } from "@shared/schema";

interface DonationCardProps {
  shelter: Shelter;
}

export function DonationCard({ shelter }: DonationCardProps) {
  const [showDonationModal, setShowDonationModal] = useState(false);

  const goalAmount = parseFloat(shelter.goalAmount);
  const raisedAmount = parseFloat(shelter.raisedAmount || "0");
  const progressPercentage = (raisedAmount / goalAmount) * 100;

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow" data-testid={`card-shelter-${shelter.id}`}>
        <div className="aspect-video overflow-hidden">
          <img
            src={shelter.imageUrl}
            alt={shelter.name}
            className="w-full h-full object-cover"
            data-testid={`img-shelter-${shelter.id}`}
          />
        </div>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold" data-testid={`text-shelter-name-${shelter.id}`}>
              {shelter.name}
            </h3>
            <VerificationBadge verified={shelter.verified || false} text="Govt. Verified" />
          </div>
          
          <p className="text-sm text-muted-foreground mb-4" data-testid={`text-shelter-description-${shelter.id}`}>
            {shelter.description}
          </p>

          <div className="mb-4">
            <Progress value={progressPercentage} className="h-2 mb-2" />
            <div className="flex justify-between text-sm">
              <span data-testid={`text-shelter-raised-${shelter.id}`}>
                ₹{raisedAmount.toLocaleString()} raised
              </span>
              <span data-testid={`text-shelter-goal-${shelter.id}`}>
                Goal: ₹{goalAmount.toLocaleString()}
              </span>
            </div>
          </div>

          {shelter.impactStats && (
            <div className="grid grid-cols-3 gap-4 mb-4 text-center">
              <div>
                <div className="text-lg font-bold text-secondary" data-testid={`text-shelter-rescued-${shelter.id}`}>
                  {shelter.impactStats.animalsRescued}
                </div>
                <div className="text-xs text-muted-foreground">Rescued</div>
              </div>
              <div>
                <div className="text-lg font-bold text-secondary" data-testid={`text-shelter-treatments-${shelter.id}`}>
                  {shelter.impactStats.treatmentsProvided}
                </div>
                <div className="text-xs text-muted-foreground">Treatments</div>
              </div>
              <div>
                <div className="text-lg font-bold text-secondary" data-testid={`text-shelter-adoptions-${shelter.id}`}>
                  {shelter.impactStats.adoptions}
                </div>
                <div className="text-xs text-muted-foreground">Adoptions</div>
              </div>
            </div>
          )}

          <Button 
            className="w-full" 
            onClick={() => setShowDonationModal(true)}
            data-testid={`button-donate-${shelter.id}`}
          >
            Donate Now
          </Button>
        </CardContent>
      </Card>

      <DonationModal
        isOpen={showDonationModal}
        onClose={() => setShowDonationModal(false)}
        shelter={shelter}
      />
    </>
  );
}
