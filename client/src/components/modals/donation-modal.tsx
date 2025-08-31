import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { DONATION_AMOUNTS } from "@/lib/constants";
import { Shield } from "lucide-react";
import { useState } from "react";
import type { Shelter } from "@shared/schema";

const donationSchema = z.object({
  amount: z.string().min(1, "Please enter an amount"),
  donorName: z.string().optional(),
  donorEmail: z.string().email("Please enter a valid email").optional(),
  anonymous: z.boolean().default(false),
});

type DonationForm = z.infer<typeof donationSchema>;

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  shelter: Shelter;
}

export function DonationModal({ isOpen, onClose, shelter }: DonationModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const form = useForm<DonationForm>({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: "",
      donorName: "",
      donorEmail: "",
      anonymous: false,
    },
  });

  const createDonation = useMutation({
    mutationFn: async (data: DonationForm) => {
      const donationData = {
        ...data,
        shelterId: shelter.id,
        amount: data.amount,
      };
      const response = await apiRequest("POST", "/api/donations", donationData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Donation Successful",
        description: "Thank you for your generous donation! Your contribution will help save animal lives.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/shelters"] });
      onClose();
      form.reset();
      setSelectedAmount(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to process donation. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: DonationForm) => {
    createDonation.mutate(data);
  };

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    form.setValue("amount", amount.toString());
  };

  const handleCustomAmount = (value: string) => {
    setSelectedAmount(null);
    form.setValue("amount", value);
  };

  const isAnonymous = form.watch("anonymous");

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle data-testid="text-donation-modal-title">
            Donate to {shelter.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="mb-4">
          <img
            src={shelter.imageUrl}
            alt={shelter.name}
            className="w-full h-32 object-cover rounded-lg mb-3"
            data-testid="img-shelter-donation"
          />
          <p className="text-sm text-muted-foreground" data-testid="text-shelter-donation-description">
            {shelter.description}
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Select Amount</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {DONATION_AMOUNTS.map((amount) => (
                <Button
                  key={amount}
                  type="button"
                  variant={selectedAmount === amount ? "default" : "outline"}
                  onClick={() => handleAmountSelect(amount)}
                  data-testid={`button-amount-${amount}`}
                >
                  ₹{amount}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="customAmount">Custom Amount</Label>
            <Input
              id="customAmount"
              type="number"
              placeholder="Enter custom amount"
              min="1"
              onChange={(e) => handleCustomAmount(e.target.value)}
              data-testid="input-custom-amount"
            />
            {form.formState.errors.amount && (
              <p className="text-sm text-destructive" data-testid="error-amount">
                {form.formState.errors.amount.message}
              </p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Controller
              name="anonymous"
              control={form.control}
              render={({ field }) => (
                <Checkbox
                  id="anonymous"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  data-testid="checkbox-anonymous"
                />
              )}
            />
            <Label htmlFor="anonymous" className="text-sm">
              Make this donation anonymous
            </Label>
          </div>

          {!isAnonymous && (
            <>
              <div>
                <Label htmlFor="donorName">Full Name</Label>
                <Input
                  id="donorName"
                  {...form.register("donorName")}
                  data-testid="input-donor-name"
                />
              </div>

              <div>
                <Label htmlFor="donorEmail">Email</Label>
                <Input
                  id="donorEmail"
                  type="email"
                  {...form.register("donorEmail")}
                  data-testid="input-donor-email"
                />
                {form.formState.errors.donorEmail && (
                  <p className="text-sm text-destructive" data-testid="error-donor-email">
                    {form.formState.errors.donorEmail.message}
                  </p>
                )}
              </div>
            </>
          )}

          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Shield className="h-4 w-4 mr-2 text-secondary" />
              <span className="text-sm font-medium">Secure Payment</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Your donation is secure and tax deductible under Section 80G. 
              You will receive a tax certificate via email.
            </p>
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel-donation">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createDonation.isPending || !form.watch("amount")}
              data-testid="button-confirm-donation"
            >
              {createDonation.isPending ? "Processing..." : `Donate ₹${form.watch("amount") || "0"}`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
