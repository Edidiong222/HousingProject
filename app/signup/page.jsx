"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";

export default function SignupPage() {
  const [role, setRole] = useState("tenant");
  const [created, setCreated] = useState(false);

  return (
    <section className="container-shell py-10">
      <div className="grid overflow-hidden rounded-[2rem] bg-porcelain shadow-luxe lg:grid-cols-2">
        <div className="order-2 p-6 sm:p-10 lg:order-1">
          <h1 className="text-3xl font-semibold tracking-tight">Create your matching profile</h1>
          <p className="mt-2 text-stone">Tell Hearthlane which side of the relationship you are on.</p>
          <div className="mt-6 grid grid-cols-2 rounded-full bg-cream p-1">
            {["tenant", "landlord"].map((item) => (
              <button key={item} onClick={() => setRole(item)} className={`rounded-full px-4 py-3 text-sm font-semibold capitalize ${role === item ? "bg-ink text-porcelain" : "text-stone"}`}>
                {item}
              </button>
            ))}
          </div>
          <form
            className="mt-6 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setCreated(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField label="First name" placeholder="Avery" required />
              <InputField label="Last name" placeholder="Stone" required />
            </div>
            <InputField label="Email" type="email" placeholder="you@example.com" required />
            <InputField label={role === "tenant" ? "Desired location" : "Primary market"} placeholder="Brooklyn Heights" />
            <InputField label="Password" type="password" placeholder="Create a password" required />
            <CustomButton type="submit" className="w-full">Create {role} account</CustomButton>
          </form>
          {created && (
            <div className="mt-5 rounded-2xl bg-mist p-4 text-sm text-stone">
              Profile created locally for demo mode. You can now test the <Link href="/dashboard" className="font-semibold text-bronzeDark">dashboard</Link>.
            </div>
          )}
        </div>
        <div className="relative order-1 min-h-[560px] lg:order-2">
          <Image src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85" alt="Sophisticated residential exterior" fill className="object-cover" priority />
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
