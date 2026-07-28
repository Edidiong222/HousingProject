"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export default function StatusToast({ type = "info", title, description }) {
  useEffect(() => {
    if (!title) return;

    toast[type](title, description ? { description } : undefined);
  }, [description, title, type]);

  return null;
}
