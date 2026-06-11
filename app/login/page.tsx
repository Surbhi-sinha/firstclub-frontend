"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { login } from "@/lib/api";
import { saveAuth } from "@/lib/auth";
import { useToast } from "@/hooks/useToast";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const { data } = await login(form.email, form.password);
        saveAuth(data.token, data.userId, data.name);
        document.cookie = `token=${data.token}; path=/; max-age=${60 * 60 * 24 * 7}`;
        toast({ title: `Welcome back, ${data.name}!`, variant: "success" });
        router.push("/dashboard");
      } catch {
        toast({ title: "Login failed", description: "Invalid email or password.", variant: "error" });
      }
    });
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1E293B] p-10">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00D2FF]">
            <span className="text-xl font-bold text-[#0A0F1C]">FC</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="mt-1 text-sm text-[#94A3B8]">Sign in to your FirstClub account</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#94A3B8]" htmlFor="email">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              autoComplete="email"
              className="border-[#334155] bg-[#0A0F1C] text-white placeholder:text-[#475569] focus:border-[#00D2FF] focus:ring-[#00D2FF]/20"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#94A3B8]" htmlFor="password">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              autoComplete="current-password"
              className="border-[#334155] bg-[#0A0F1C] text-white placeholder:text-[#475569] focus:border-[#00D2FF] focus:ring-[#00D2FF]/20"
            />
          </div>
          <Button
            type="submit"
            className="mt-2 w-full rounded-xl bg-[#00D2FF] font-semibold text-[#0A0F1C] hover:bg-[#00D2FF]/90"
            disabled={isPending}
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign in
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#94A3B8]">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-[#00D2FF] hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
