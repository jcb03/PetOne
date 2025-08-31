import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerificationBadgeProps {
  verified: boolean;
  text?: string;
  className?: string;
}

export function VerificationBadge({ 
  verified, 
  text = "Verified", 
  className 
}: VerificationBadgeProps) {
  if (!verified) return null;

  return (
    <div className={cn(
      "verified-badge px-2 py-1 rounded-full text-xs text-white font-medium inline-flex items-center",
      className
    )}>
      <Check className="mr-1 h-3 w-3" />
      {text}
    </div>
  );
}
