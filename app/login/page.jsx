"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";

export default function LoginPage() {
  const [role, setRole] = useState("tenant");
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <section className="container-shell py-10">
      <div className="grid overflow-hidden rounded-[2rem] bg-porcelain shadow-luxe lg:grid-cols-2">
        <div className="relative min-h-[560px]">
          <Image src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85" alt="Elegant living room" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-porcelain">
            <p className="text-sm uppercase tracking-[0.18em] text-bronze">Welcome back</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">Resume your housing match with context intact.</h1>
          </div>
        </div>
        <div className="p-6 sm:p-10">
          <h2 className="text-3xl font-semibold tracking-tight">Log in</h2>
          <p className="mt-2 text-stone">Use the role switcher to simulate tenant and landlord flows.</p>
          <div className="mt-6 grid grid-cols-2 rounded-full bg-cream p-1">
            {["tenant", "landlord"].map((item) => (
              <button key={item} onClick={() => setRole(item)} className={`rounded-full px-4 py-3 text-sm font-semibold capitalize ${role === item ? "bg-ink text-porcelain" : "text-stone"}`}>
                I am a {item}
              </button>
            ))}
          </div>
          <form
            className="mt-6 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setLoggedIn(true);
            }}
          >
            <InputField label="Email" type="email" placeholder="you@example.com" required />
            <InputField label="Password" type="password" placeholder="••••••••" required />
            <CustomButton type="submit" className="w-full">Log in as {role}</CustomButton>
          </form>
          {loggedIn && (
            <div className="mt-5 rounded-2xl bg-mist p-4 text-sm text-stone">
              Demo login complete. Your active role is <strong className="text-ink">{role}</strong>. Open the dashboard to test that layout.
            </div>
          )}
          <p className="mt-6 text-sm text-stone">
            New to Hearthlane? <Link href="/signup" className="font-semibold text-bronzeDark">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
