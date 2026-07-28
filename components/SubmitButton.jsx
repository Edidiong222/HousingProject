"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import CustomButton from "@/components/CustomButton";

export default function SubmitButton({ children, pendingText = "Working...", className = "", variant = "primary" }) {
  const { pending } = useFormStatus();

  return (
    <CustomButton type="submit" variant={variant} disabled={pending} className={`gap-2 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}>
      {pending && <Loader2 size={18} className="animate-spin" />}
      {pending ? pendingText : children}
    </CustomButton>
  );
}
