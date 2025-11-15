import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCreditCard, FiCheckCircle, FiLock } from 'react-icons/fi';
import { FaPaypal, FaGooglePay, FaApplePay } from 'react-icons/fa';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: {
    name: string;
    price: number;
    features: string[];
  };
}

const paymentMethods = [
  { key: 'card', label: 'Card', icon: <FiCreditCard className="h-6 w-6 mb-1" /> },
  { key: 'paypal', label: 'PayPal', icon: <FaPaypal className="h-6 w-6 mb-1" /> },
  { key: 'google', label: 'Google Pay', icon: <FaGooglePay className="h-6 w-6 mb-1" /> },
  { key: 'apple', label: 'Apple Pay', icon: <FaApplePay className="h-6 w-6 mb-1" /> },
];

type PaymentMethod = 'card' | 'paypal' | 'google' | 'apple';

function generateTransactionId() {
  return 'TH' + Math.floor(Math.random() * 1e8).toString().padStart(8, '0');
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, plan }) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvc: '' });
  const [paypal, setPaypal] = useState({ email: '', name: '' });
  const [paypalError, setPaypalError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receipt, setReceipt] = useState<any>(null);

  // Reset state when modal is closed
  React.useEffect(() => {
    if (!isOpen) {
      setPaymentMethod('card');
      setCard({ number: '', name: '', expiry: '', cvc: '' });
      setPaypal({ email: '', name: '' });
      setPaypalError('');
      setIsProcessing(false);
      setIsSuccess(false);
      setShowReceipt(false);
      setReceipt(null);
    }
  }, [isOpen]);

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };
  const handlePaypalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaypal({ ...paypal, [e.target.name]: e.target.value });
    setPaypalError('');
  };

  const validatePaypal = () => {
    if (!paypal.email) {
      setPaypalError('PayPal email is required');
      return false;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(paypal.email)) {
      setPaypalError('Enter a valid email address');
      return false;
    }
    return true;
  };

  const handlePay = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (paymentMethod === 'paypal' && !validatePaypal()) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Prepare receipt details
      const now = new Date();
      setReceipt({
        plan: plan.name,
        price: plan.price,
        method: paymentMethod,
        paypalEmail: paymentMethod === 'paypal' ? paypal.email : undefined,
        date: now.toLocaleString(),
        transactionId: generateTransactionId(),
      });
      setShowReceipt(true);
    }, 1800);
  };

  const handleCloseReceipt = () => {
    setShowReceipt(false);
    setIsSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            aria-label="Close"
            disabled={isProcessing}
          >
            <FiX className="w-6 h-6" />
          </button>

          <h3 className="text-xl font-bold text-gray-900 mb-2">Complete Your Purchase</h3>
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-medium">{plan.name} Plan</span>
              <span className="text-gray-900 font-bold">${plan.price}/month</span>
            </div>
          </div>

          {showReceipt && receipt ? (
            <div className="flex flex-col items-center py-6">
              <FiCheckCircle className="text-green-500 w-14 h-14 mb-4" />
              <h4 className="text-lg font-semibold mb-2">Payment Successful!</h4>
              <p className="text-gray-600 text-center mb-4">Thank you for your purchase. Here is your receipt:</p>
              <div className="w-full bg-gray-50 rounded-lg p-4 mb-4 text-sm">
                <div className="flex justify-between mb-1"><span className="font-medium">Plan:</span> <span>{receipt.plan}</span></div>
                <div className="flex justify-between mb-1"><span className="font-medium">Price:</span> <span>${receipt.price}/month</span></div>
                <div className="flex justify-between mb-1"><span className="font-medium">Payment Method:</span> <span className="capitalize">{receipt.method}</span></div>
                {receipt.paypalEmail && (
                  <div className="flex justify-between mb-1"><span className="font-medium">PayPal Email:</span> <span>{receipt.paypalEmail}</span></div>
                )}
                <div className="flex justify-between mb-1"><span className="font-medium">Date:</span> <span>{receipt.date}</span></div>
                <div className="flex justify-between mb-1"><span className="font-medium">Transaction ID:</span> <span>{receipt.transactionId}</span></div>
              </div>
              <button
                onClick={handleCloseReceipt}
                className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors mt-2"
              >
                Close
              </button>
            </div>
          ) : isSuccess ? (
            <div className="flex flex-col items-center py-10">
              <FiCheckCircle className="text-green-500 w-14 h-14 mb-4" />
              <h4 className="text-lg font-semibold mb-2">Payment Successful!</h4>
              <p className="text-gray-600 text-center">Thank you for your purchase. You will receive a confirmation email soon.</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Select Payment Method</h4>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.key}
                      type="button"
                      onClick={() => setPaymentMethod(method.key as PaymentMethod)}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-colors duration-150 focus:outline-none ${
                        paymentMethod === method.key ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      }`}
                      disabled={isProcessing}
                    >
                      {method.icon}
                      <span className="text-xs font-medium">{method.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {paymentMethod === 'card' && (
                <form onSubmit={handlePay} className="space-y-3">
                  <input
                    type="text"
                    name="number"
                    placeholder="Card Number"
                    value={card.number}
                    onChange={handleCardChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                    disabled={isProcessing}
                  />
                  <input
                    type="text"
                    name="name"
                    placeholder="Name on Card"
                    value={card.name}
                    onChange={handleCardChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                    disabled={isProcessing}
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      value={card.expiry}
                      onChange={handleCardChange}
                      className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      required
                      disabled={isProcessing}
                    />
                    <input
                      type="text"
                      name="cvc"
                      placeholder="CVC"
                      value={card.cvc}
                      onChange={handleCardChange}
                      className="w-1/2 px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      required
                      disabled={isProcessing}
                    />
                  </div>
                  <div className="flex items-center mt-2">
                    <FiLock className="h-4 w-4 text-gray-400 mr-1" />
                    <span className="text-xs text-gray-500">Your payment is secure and encrypted</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full mt-4 bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {isProcessing ? 'Processing...' : `Pay $${plan.price}`}
                  </button>
                </form>
              )}

              {paymentMethod === 'paypal' && (
                <form onSubmit={handlePay} className="space-y-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="PayPal Email"
                    value={paypal.email}
                    onChange={handlePaypalChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                    disabled={isProcessing}
                  />
                  <input
                    type="text"
                    name="name"
                    placeholder="Name (optional)"
                    value={paypal.name}
                    onChange={handlePaypalChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    disabled={isProcessing}
                  />
                  {paypalError && <p className="text-red-500 text-xs mt-1">{paypalError}</p>}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {isProcessing ? 'Processing...' : 'Continue with PayPal'}
                  </button>
                </form>
              )}

              {paymentMethod === 'google' && (
                <div className="mt-4">
                  <button
                    onClick={handlePay}
                    disabled={isProcessing}
                    className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {isProcessing ? 'Processing...' : 'Pay with Google Pay'}
                  </button>
                </div>
              )}
              {paymentMethod === 'apple' && (
                <div className="mt-4">
                  <button
                    onClick={handlePay}
                    disabled={isProcessing}
                    className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {isProcessing ? 'Processing...' : 'Pay with Apple Pay'}
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentModal; 