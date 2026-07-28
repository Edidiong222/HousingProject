"use client";

import Image from "next/image";
import { SignUp } from "@clerk/nextjs";
import { useState } from "react";

export default function SignupPage() {
  const [role, setRole] = useState("TENANT");

  return (
    <section className="container-shell py-10">
      <div className="grid overflow-hidden rounded-[2rem] bg-porcelain shadow-luxe lg:grid-cols-2">
        <div className="order-2 p-6 sm:p-10 lg:order-1">
          <h1 className="text-3xl font-semibold tracking-tight">Create your matching profile</h1>
          <p className="mt-2 text-stone">Choose your account type, then finish sign-up with Clerk.</p>
          <div className="my-6 grid grid-cols-2 rounded-full bg-cream p-1">
            {[
              ["TENANT", "Tenant"],
              ["LANDLORD", "Landlord"]
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setRole(value)}
                className={`rounded-full px-4 py-3 text-sm font-semibold ${role === value ? "bg-ink text-porcelain" : "text-stone"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <SignUp
            key={role}
            routing="path"
            path="/signup"
            signInUrl="/login"
            forceRedirectUrl="/dashboard"
            unsafeMetadata={{ role }}
            appearance={{
              elements: {
                cardBox: "shadow-none",
                card: "bg-transparent shadow-none p-0",
                formButtonPrimary: "bg-bronze hover:bg-bronzeDark",
                footerActionLink: "text-bronzeDark"
              }
            }}
          />
        </div>
        <div className="relative order-1 min-h-[560px] lg:order-2">
          <Image
            src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85"
            alt="Sophisticated residential exterior"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-porcelain">
            <p className="text-sm uppercase tracking-[0.18em] text-bronze">Start aligned</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight">A better lease starts before the application.</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
