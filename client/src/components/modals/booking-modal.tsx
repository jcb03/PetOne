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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { ServiceProvider } from "@shared/schema";

const bookingSchema = z.object({
  userId: z.string().default("user1"), // Mock user ID
  serviceType: z.string().min(1, "Please select a service"),
  appointmentDate: z.string().min(1, "Please select a date and time"),
  notes: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  provider: ServiceProvider;
}

export function BookingModal({ isOpen, onClose, provider }: BookingModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      userId: "user1",
      serviceType: "",
      appointmentDate: "",
      notes: "",
    },
  });

  const createBooking = useMutation({
    mutationFn: async (data: BookingForm) => {
      const bookingData = {
        ...data,
        serviceProviderId: provider.id,
        appointmentDate: new Date(data.appointmentDate).toISOString(),
      };
      const response = await apiRequest("POST", "/api/bookings", bookingData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Booking Confirmed",
        description: "Your appointment has been booked successfully. You will receive a confirmation email.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      onClose();
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to book appointment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingForm) => {
    createBooking.mutate(data);
  };

  // Generate next 7 days with time slots
  const generateTimeSlots = () => {
    const slots: { value: string; label: string }[] = [];
    const today = new Date();
    
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const timeSlots = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];
      
      timeSlots.forEach(time => {
        const dateTime = new Date(date);
        const [hours, minutes] = time.split(':');
        dateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        
        slots.push({
          value: dateTime.toISOString(),
          label: `${date.toLocaleDateString()} at ${time}`,
        });
      });
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle data-testid="text-booking-modal-title">
            Book Appointment with {provider.name}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="serviceType">Service Type</Label>
            <Controller
              name="serviceType"
              control={form.control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="select-service-type">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {(provider.services || []).map((service, index) => (
                      <SelectItem key={index} value={service} data-testid={`option-service-${index}`}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {form.formState.errors.serviceType && (
              <p className="text-sm text-destructive" data-testid="error-service-type">
                {form.formState.errors.serviceType.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="appointmentDate">Appointment Date & Time</Label>
            <Controller
              name="appointmentDate"
              control={form.control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="select-appointment-date">
                    <SelectValue placeholder="Select date and time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot, index) => (
                      <SelectItem key={index} value={slot.value} data-testid={`option-time-slot-${index}`}>
                        {slot.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {form.formState.errors.appointmentDate && (
              <p className="text-sm text-destructive" data-testid="error-appointment-date">
                {form.formState.errors.appointmentDate.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              rows={3}
              placeholder="Any special requirements or notes for the service provider..."
              {...form.register("notes")}
              data-testid="textarea-notes"
            />
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm font-medium mb-2">Booking Summary:</p>
            <div className="text-sm space-y-1">
              <div>Provider: {provider.name}</div>
              <div>Location: {provider.location}</div>
              <div>Price Range: {provider.priceRange}</div>
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel-booking">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createBooking.isPending}
              data-testid="button-confirm-booking"
            >
              {createBooking.isPending ? "Booking..." : "Confirm Booking"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
