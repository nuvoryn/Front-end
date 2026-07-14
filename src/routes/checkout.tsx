import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { Nav } from "@/components/nuvoryn/Nav";
import { Footer } from "@/components/nuvoryn/Footer";
import { useMemo, useState } from "react";

const pricingPlans = [
  {
    id: "starter",
    name: "Starter Plan",
    monthlyPrice: 49,
    annualPrice: 468,
    description: "For small teams exploring generative AI.",
    monthlyCheckoutUrl: 'https://buy.stripe.com/test_fZufZh8V9dYM3VD88C6g803',
    annualCheckoutUrl: 'https://buy.stripe.com/test_8x200j7R5aMA2RzgF86g800',
    monthlyProductId: 'prod_UrH96Gauoyo3qF',
    annualProductId: 'prod_UrKM9azExMqVN4',
    features: [
      "Up to 10 users",
      "5 AI agents",
      "100K generations / mo",
      "Standard integrations",
      "Email support",
    ],
  },
  {
    id: "business",
    name: "Business Plan",
    monthlyPrice: 249,
    annualPrice: 2388,
    description: "For growing companies scaling AI operations.",
    monthlyCheckoutUrl: 'https://buy.stripe.com/test_7sY4gz3AP2g4dwdex06g802',
    annualCheckoutUrl: 'https://buy.stripe.com/test_eVqeVd7R5dYMgIp0Ga6g801',
    monthlyProductId: 'prod_UrHAclNDAvZRzA',
    annualProductId: 'prod_UrKM8iOSX9ZTfu',
    features: [
      "Up to 100 users",
      "Unlimited agents",
      "2M generations / mo",
      "All integrations",
      "SSO & RBAC",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Plan",
    monthlyPrice: 999,
    annualPrice: 9999,
    description: "Advanced features + unlimited users.",
    monthlyCheckoutUrl: '#',
    annualCheckoutUrl: '#',
    monthlyProductId: '',
    annualProductId: '',
    features: [
      "Unlimited users",
      "Private deployment",
      "Custom SLAs",
      "Dedicated GPU compute",
      "SOC 2 & compliance",
      "Solutions engineering",
    ],
  },
];

export const Route = createFileRoute("/checkout")({
  component: Checkout,
});

function Checkout() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const planId = searchParams.get("plan") ?? "starter";
  const billingCycle = searchParams.get("cycle") === "annually" ? "annually" : "monthly";
  const plan = useMemo(
    () => pricingPlans.find((item) => item.id === planId) ?? pricingPlans[0],
    [planId],
  );

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const priceLabel = billingCycle === "monthly" ? `$${plan.monthlyPrice}/mo` : `$${plan.annualPrice}/yr`;
  const billingLabel = billingCycle === "monthly" ? "Monthly" : "Annual";

  return (
    <div className="min-h-screen bg-[#051F20] text-white">
      <Nav actionButton={{ label: "Home", href: "/#home" }} />

      <main className="pt-[96px] pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-sm text-[#8EB69B] font-semibold">
              <Link to="/#pricing" className="hover:text-white transition-colors">
                ← Back to pricing
              </Link>
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.22em] text-[#8EB69B] font-semibold">Secure checkout</p>
              <h1 className="text-4xl sm:text-5xl font-bold">Activate your plan</h1>
              <p className="max-w-3xl text-[#D9E5DD]/75 text-base md:text-lg">
                Complete the payment details below to activate your selected Nuvoryn plan.
              </p>
            </div>
          </div>

          <div className="grid gap-8 xl:grid-cols-[1.4fr_0.9fr]">
            <section className="rounded-[2rem] border border-white/10 bg-[#0B2B26] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
              <div className="mb-8 rounded-[1.75rem] border border-[#8EB69B]/20 bg-[#051F20] p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-[#8EB69B] font-semibold">Selected plan</p>
                    <h2 className="text-3xl font-bold mt-3">{plan.name}</h2>
                    <p className="mt-2 text-[#D9E5DD]/70">{plan.description}</p>
                  </div>
                  <div className="rounded-3xl bg-[#163832] px-4 py-3 text-sm font-semibold text-[#A3E635]">
                    {billingLabel} billing
                  </div>
                </div>
                <div className="mt-6 flex items-end justify-between gap-6">
                  <div>
                    <span className="text-5xl font-bold">{priceLabel}</span>
                    <p className="mt-1 text-sm text-[#D9E5DD]/70">
                      {billingCycle === "monthly" ? "Billed monthly" : "Billed yearly"}
                    </p>
                    <p className="mt-2 text-xs text-[#8EB69B]/80">
                      Product ID: {billingCycle === "monthly" ? plan.monthlyProductId : plan.annualProductId}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-white/5 px-4 py-3 text-sm text-[#D9E5DD]">
                    {plan.features.length} features included
                  </div>
                </div>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#D9E5DD]/70">Full name</span>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={handleChange("fullName")}
                      placeholder="Jane Doe"
                      className="w-full rounded-3xl border border-white/10 bg-[#051F20] px-4 py-3 text-white placeholder:text-[#8EB69B]/40 focus:border-[#A3E635] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#D9E5DD]/70">Email address</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      placeholder="jane@company.com"
                      className="w-full rounded-3xl border border-white/10 bg-[#051F20] px-4 py-3 text-white placeholder:text-[#8EB69B]/40 focus:border-[#A3E635] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="space-y-4">
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#D9E5DD]/70">Card number</span>
                    <input
                      type="text"
                      value={form.cardNumber}
                      onChange={handleChange("cardNumber")}
                      placeholder="1234 5678 9012 3456"
                      className="w-full rounded-3xl border border-white/10 bg-[#051F20] px-4 py-3 text-white placeholder:text-[#8EB69B]/40 focus:border-[#A3E635] focus:outline-none"
                    />
                  </label>

                  <div className="grid gap-4 md:grid-cols-3">
                    <label className="block">
                      <span className="mb-2 block text-sm text-[#D9E5DD]/70">Expiry</span>
                      <input
                        type="text"
                        value={form.expiryDate}
                        onChange={handleChange("expiryDate")}
                        placeholder="MM/YY"
                        className="w-full rounded-3xl border border-white/10 bg-[#051F20] px-4 py-3 text-white placeholder:text-[#8EB69B]/40 focus:border-[#A3E635] focus:outline-none"
                      />
                    </label>
                    <label className="block md:col-span-2">
                      <span className="mb-2 block text-sm text-[#D9E5DD]/70">CVC</span>
                      <input
                        type="text"
                        value={form.cvc}
                        onChange={handleChange("cvc")}
                        placeholder="123"
                        className="w-full rounded-3xl border border-white/10 bg-[#051F20] px-4 py-3 text-white placeholder:text-[#8EB69B]/40 focus:border-[#A3E635] focus:outline-none"
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-3xl bg-[#A3E635] px-6 py-4 text-base font-semibold text-[#051F20] transition hover:bg-[#b6f040]"
                >
                  Activate {plan.name}
                </button>
              </form>

              {submitted && (
                <div className="mt-6 rounded-3xl border border-[#A3E635]/30 bg-[#163832] p-6 text-sm text-[#D9E5DD]/80">
                  <p className="text-[#A3E635] font-semibold">Payment complete.</p>
                  <p className="mt-2">
                    Your {plan.name} has been activated. You can now access Nuvoryn with the selected plan.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      to="/"
                      className="rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                    >
                      Back to homepage
                    </Link>
                    <Link
                      to="/#pricing"
                      className="rounded-full border border-[#8EB69B] px-5 py-3 text-sm font-semibold text-[#A3E635] transition hover:bg-[#A3E635]/10"
                    >
                      Choose another plan
                    </Link>
                  </div>
                </div>
              )}

              <div className="mt-6 rounded-3xl border border-[#8EB69B]/15 bg-[#051F20] p-5 text-sm text-[#D9E5DD]/70">
                <p className="font-semibold text-white">Your payment details are securely processed.</p>
                <p className="mt-2 leading-6">
                  This page is your final step to activate Nuvoryn access. After submitting, you'll get access to the selected plan and onboarding details.
                </p>
              </div>
            </section>

            <aside className="rounded-[2rem] border border-white/10 bg-[#163832] p-8">
              <div className="mb-8">
                <p className="text-sm uppercase tracking-[0.24em] text-[#8EB69B] font-semibold">Plan summary</p>
                <h2 className="mt-4 text-3xl font-bold">{plan.name}</h2>
                <p className="mt-2 text-[#D9E5DD]/70">{plan.description}</p>
              </div>

              <div className="mb-8 rounded-[1.75rem] bg-[#051F20]/80 p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm uppercase tracking-[0.18em] text-[#8EB69B] font-semibold">Billing</span>
                  <span className="text-sm text-white">{billingLabel}</span>
                </div>
                <div className="mt-4 flex items-end gap-3">
                  <span className="text-5xl font-bold text-white">{priceLabel}</span>
                </div>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[#8EB69B] font-semibold">Included features</p>
                <ul className="mt-5 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="text-[#D9E5DD]/75 text-sm leading-6">
                      • {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
