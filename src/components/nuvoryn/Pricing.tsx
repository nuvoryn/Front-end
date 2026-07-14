import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const discountRate = 20;

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter Plan',
      monthlyPrice: 49,
      annualPrice: 468,
      description: 'For small teams exploring generative AI.',
      features: [
        'Up to 10 users',
        '5 AI agents',
        '100K generations / mo',
        'Standard integrations',
        'Email support'
      ],
      monthlyCheckoutUrl: 'https://buy.stripe.com/test_fZufZh8V9dYM3VD88C6g803',
      annualCheckoutUrl: 'https://buy.stripe.com/test_8x200j7R5aMA2RzgF86g800',
      monthlyProductId: 'prod_UrH96Gauoyo3qF',
      annualProductId: 'prod_UrKM9azExMqVN4',
      popular: false,
    },
    {
      id: 'business',
      name: 'Business Plan',
      monthlyPrice: 249,
      annualPrice: 2388,
      description: 'For growing companies scaling AI operations.',
      features: [
        'Up to 100 users',
        'Unlimited agents',
        '2M generations / mo',
        'All integrations',
        'SSO & RBAC',
        'Priority support'
      ],
      monthlyCheckoutUrl: 'https://buy.stripe.com/test_7sY4gz3AP2g4dwdex06g802',
      annualCheckoutUrl: 'https://buy.stripe.com/test_eVqeVd7R5dYMgIp0Ga6g801',
      monthlyProductId: 'prod_UrHAclNDAvZRzA',
      annualProductId: 'prod_UrKM8iOSX9ZTfu',
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise Plan',
      monthlyPrice: 999,
      annualPrice: 9999,
      description: 'Advanced features + unlimited users.',
      features: [
        'Unlimited users',
        'Private deployment',
        'Custom SLAs',
        'Dedicated GPU compute',
        'SOC 2 & compliance',
        'Solutions engineering'
      ],
      monthlyCheckoutUrl: '#',
      annualCheckoutUrl: '#',
      monthlyProductId: '',
      annualProductId: '',
      popular: false,
    },
  ];

  const calculateAnnualPrice = (monthlyPrice: number, annualPrice: number) => {
    return annualPrice;
  };

  return (
    <section id="pricing" className="relative w-full overflow-hidden pt-8 pb-24 md:pt-12 md:pb-32" style={{ background: '#0B2B26', scrollMarginTop: '88px' }}>
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center items-center gap-4 sm:gap-5 mt-5 text-center"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8EB69B] font-sub">Pricing</div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Plans that <span className="text-gradient">scale with you</span>.
          </h2>
          <span className="text-center text-[#D9E5DD]/75 text-base md:text-lg font-sub">
            Select from our range of flexible plans <br /> tailored to suit every stage of your business.
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center items-center mt-10"
        >
          <div
            className="w-64 h-12 rounded-full flex justify-between items-center px-1.5 z-50 transition-all duration-300"
            style={{ background: 'rgba(35, 83, 71, 0.6)', border: '1px solid rgba(142,182,155,0.2)' }}
          >
            <span
              className={`px-5 py-2 rounded-full text-sm font-semibold cursor-pointer transition-all duration-300 ${billingCycle === 'monthly' ? 'bg-[#A3E635] text-[#051F20]' : 'text-white hover:text-[#A3E635]'}`}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly
            </span>
            <span
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold cursor-pointer transition-all duration-300 ${billingCycle === 'annually' ? 'bg-[#A3E635] text-[#051F20]' : 'text-white hover:text-[#A3E635]'}`}
              onClick={() => setBillingCycle('annually')}
            >
              Annually
              <span className={`flex flex-col items-center justify-center rounded-full px-3 py-1 text-[9px] leading-[1.1] uppercase tracking-wider font-bold ${billingCycle === 'annually' ? 'bg-[#051F20] text-[#A3E635]' : 'bg-[#A3E635]/20 text-[#A3E635]'}`}>
                <span>Save</span>
                <span>{discountRate}%</span>
              </span>
            </span>
          </div>
        </motion.div>

        <div className="flex justify-center items-stretch flex-wrap lg:flex-nowrap gap-6 mt-8 max-w-6xl mx-auto z-50">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative w-full sm:w-[340px] rounded-[2rem] flex flex-col transition-all duration-300 overflow-hidden"
              style={{
                background: plan.popular ? 'linear-gradient(160deg,#235347,#163832)' : '#235347',
                border: plan.popular ? '1px solid rgba(163,230,53,0.4)' : '1px solid rgba(218,241,222,0.08)',
                boxShadow: plan.popular ? '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(163,230,53,0.1)' : '0 10px 30px rgba(0,0,0,0.2)',
              }}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 text-center py-1.5 text-[10px] font-bold uppercase tracking-[0.2em]" style={{ background: '#A3E635', color: '#051F20' }}>
                  Most Popular
                </div>
              )}
              <div className="p-8 pb-6 flex flex-col">
                <span className="text-xl font-semibold text-white">{plan.name}</span>
                <span className="text-[#D9E5DD]/70 text-sm mt-2 font-sub h-10">{plan.description}</span>
                
                <div className="mt-6 mb-6 min-h-[80px] flex flex-col justify-start">
                  {plan.name === 'Enterprise Plan' ? (
                    <span className="text-white text-5xl font-bold font-display">Custom</span>
                  ) : (
                    <div>
                      <span className="text-white text-5xl font-bold font-display">
                        {billingCycle === 'monthly' ? `$${plan.monthlyPrice}` : `$${plan.annualPrice}`}
                      </span>
                      <span className="text-sm text-[#D9E5DD]/60 font-sub ml-1">
                        {billingCycle === 'monthly' ? '/ mo' : '/ yr'}
                      </span>
                      {billingCycle === 'annually' && (
                        <div className="text-xs text-[#8EB69B] mt-1 font-sub">Billed once yearly</div>
                      )}
                    </div>
                  )}
                </div>
                
                {plan.name === 'Enterprise Plan' ? (
                  <button
                    onClick={() => { const el = document.getElementById('contact'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                    className={`flex h-12 w-full items-center justify-center rounded-xl font-semibold text-sm transition-all duration-300 bg-transparent text-white border border-[#8EB69B] hover:bg-[rgba(142,182,155,0.1)]`}
                  >
                    Contact Sales
                  </button>
                ) : (
                  <a href={billingCycle === 'monthly' ? plan.monthlyCheckoutUrl : plan.annualCheckoutUrl} target="_blank" rel="noopener noreferrer" className="w-full">
                    <div
                      className={`flex h-12 w-full items-center justify-center rounded-xl font-semibold text-sm transition-all duration-300 ${plan.popular ? 'bg-[#A3E635] text-[#051F20] hover:bg-[#b6f040] shadow-[0_0_20px_rgba(163,230,53,0.3)]' : 'bg-transparent text-white border border-[#8EB69B] hover:bg-[rgba(142,182,155,0.1)]'}`}
                      aria-label={`Checkout with Stripe for ${plan.name}`}
                    >
                      Get Started
                    </div>
                  </a>
                )}
              </div>
              
              <div className="p-8 pt-6 border-t border-[rgba(218,241,222,0.08)] flex-1" style={{ background: 'rgba(5, 31, 32, 0.2)' }}>
                <span className="text-white text-sm font-semibold tracking-wide uppercase">Included Features</span>
                <ul className="mt-5 space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="text-[#D9E5DD]/85 text-sm font-sub flex items-start gap-3">
                       <div className="mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0" style={{ background: plan.popular ? "rgba(163,230,53,0.2)" : "rgba(142,182,155,0.2)" }}>
                         <Check size={12} className={plan.popular ? "text-[#A3E635]" : "text-[#8EB69B]"} />
                       </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
