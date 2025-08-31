import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Pet } from "@shared/schema";

const inquirySchema = z.object({
  inquirerName: z.string().min(2, "Name must be at least 2 characters"),
  inquirerEmail: z.string().email("Please enter a valid email"),
  inquirerPhone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type InquiryForm = z.infer<typeof inquirySchema>;

interface ContactSellerModalProps {
  isOpen: boolean;
  onClose: () => void;
  pet: Pet;
}

export function ContactSellerModal({ isOpen, onClose, pet }: ContactSellerModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InquiryForm>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      inquirerName: "",
      inquirerEmail: "",
      inquirerPhone: "",
      message: `Hi, I'm interested in your ${pet.breed}. Could you please provide more details?`,
    },
  });

  const createInquiry = useMutation({
    mutationFn: async (data: InquiryForm) => {
      const response = await apiRequest("POST", `/api/pets/${pet.id}/inquiries`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent",
        description: "Your inquiry has been sent to the seller. They will contact you soon.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/pets", pet.id, "inquiries"] });
      onClose();
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InquiryForm) => {
    createInquiry.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle data-testid="text-modal-title">
            Contact Seller - {pet.breed}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="inquirerName">Full Name</Label>
            <Input
              id="inquirerName"
              {...form.register("inquirerName")}
              data-testid="input-inquirer-name"
            />
            {form.formState.errors.inquirerName && (
              <p className="text-sm text-destructive" data-testid="error-inquirer-name">
                {form.formState.errors.inquirerName.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="inquirerEmail">Email</Label>
            <Input
              id="inquirerEmail"
              type="email"
              {...form.register("inquirerEmail")}
              data-testid="input-inquirer-email"
            />
            {form.formState.errors.inquirerEmail && (
              <p className="text-sm text-destructive" data-testid="error-inquirer-email">
                {form.formState.errors.inquirerEmail.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="inquirerPhone">Phone Number</Label>
            <Input
              id="inquirerPhone"
              {...form.register("inquirerPhone")}
              data-testid="input-inquirer-phone"
            />
            {form.formState.errors.inquirerPhone && (
              <p className="text-sm text-destructive" data-testid="error-inquirer-phone">
                {form.formState.errors.inquirerPhone.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              rows={4}
              {...form.register("message")}
              data-testid="textarea-message"
            />
            {form.formState.errors.message && (
              <p className="text-sm text-destructive" data-testid="error-message">
                {form.formState.errors.message.message}
              </p>
            )}
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createInquiry.isPending}
              data-testid="button-send-inquiry"
            >
              {createInquiry.isPending ? "Sending..." : "Send Inquiry"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
