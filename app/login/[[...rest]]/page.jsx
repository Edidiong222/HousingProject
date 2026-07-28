import Image from "next/image";
import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <section className="container-shell py-10">
      <div className="grid overflow-hidden rounded-[2rem] bg-porcelain shadow-luxe lg:grid-cols-2">
        <div className="relative min-h-[560px]">
          <Image
            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
            alt="Elegant living room"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-porcelain">
            <p className="text-sm uppercase tracking-[0.18em] text-bronze">Welcome back</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight">Resume your housing match with context intact.</h1>
          </div>
        </div>
        <div className="grid place-items-center p-6 sm:p-10">
          <SignIn
            routing="path"
            path="/login"
            signUpUrl="/signup"
            forceRedirectUrl="/dashboard"
            appearance={{
              elements: {
                cardBox: "shadow-none",
                card: "bg-transparent shadow-none",
                formButtonPrimary: "bg-bronze hover:bg-bronzeDark",
                footerActionLink: "text-bronzeDark"
              }
            }}
          />
        </div>
      </div>
    </section>
  );
}
