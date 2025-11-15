import React, { useState, useEffect } from 'react';
import { FaCheck, FaCrown, FaRocket, FaUser } from 'react-icons/fa';
import { formatUsdToInr } from '../../lib/currency';

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  popular?: boolean;
}

const PricingTiers: React.FC = () => {
  const tiers: PricingTier[] = [
    {
      name: 'Free',
      price: formatUsdToInr(0),
      description: 'Perfect for getting started',
      features: [
        'Basic profile',
        'Limited job applications',
        'Basic search',
        'Email support',
        'Community access'
      ],
      icon: <FaUser className="text-gray-600" />
    },
    {
      name: 'Pro',
      price: formatUsdToInr(29),
      description: 'Best for freelancers',
      features: [
        'Everything in Free',
        'Unlimited job applications',
        'Advanced search filters',
        'Priority support',
        'Featured profile',
        'Analytics dashboard',
        'Custom portfolio'
      ],
      icon: <FaRocket className="text-emerald-600" />,
      popular: true
    },
    {
      name: 'Enterprise',
      price: formatUsdToInr(99),
      description: 'For teams and agencies',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Custom branding',
        'API access',
        'Dedicated support',
        'Advanced analytics',
        'Custom integrations',
        'Team management'
      ],
      icon: <FaCrown className="text-yellow-600" />
    }
  ];

  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return;
    setIsProcessing(true);
    setError('');
    try {
      // Simulate payment or call your payment API here
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSuccess(true);
      // Optionally close modal after a delay
      setTimeout(() => {
        setSuccess(false);
        // onClose();
      }, 2000);
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (success) {
      // Do something once on success
    }
  }, [success]);

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Choose the plan that's right for you
          </p>
        </div>

        <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:mx-0 xl:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-lg shadow-lg divide-y divide-gray-200 ${
                tier.popular ? 'border-2 border-emerald-500' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                        {tier.icon}
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">{tier.name}</h3>
                      <p className="text-sm text-gray-500">{tier.description}</p>
                    </div>
                  </div>
                  {tier.popular && (
                    <span className="px-3 py-1 text-sm font-semibold text-emerald-600 bg-emerald-100 rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <div className="mt-6">
                  <p className="text-4xl font-extrabold text-gray-900">{tier.price}</p>
                  <p className="mt-1 text-sm text-gray-500">per month</p>
                </div>
                <button
                  className={`mt-8 block w-full py-3 px-4 rounded-md text-center font-medium ${
                    tier.popular
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                  type="submit"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Processing...' : tier.name === 'Free' ? 'Get Started' : 'Start Free Trial'}
                </button>
              </div>
              <div className="pt-6 pb-8 px-6">
                <h4 className="text-sm font-medium text-gray-900 tracking-wide">
                  What's included
                </h4>
                <ul className="mt-6 space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex space-x-3">
                      <FaCheck className="flex-shrink-0 h-5 w-5 text-emerald-500" />
                      <span className="text-sm text-gray-500">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Free Trial Banner */}
        <div className="mt-12 bg-emerald-50 rounded-lg p-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-emerald-900">
                Try all features free for 3 days
              </h3>
              <p className="mt-1 text-sm text-emerald-700">
                No credit card required. Cancel anytime.
              </p>
            </div>
            <button className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700 transition-colors">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingTiers; 