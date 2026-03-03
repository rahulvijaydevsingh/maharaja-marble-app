'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, Phone, Save } from 'lucide-react';

interface ContactStepProps {
  value?: string;
  onUpdate: (value: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ContactStep({ value, onUpdate, onNext, onPrev }: ContactStepProps) {
  const isValidPhone = value && /^[6-9]\d{9}$/.test(value);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
          <Save className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Save Your Progress
        </h2>
        <p className="text-gray-600 max-w-md">
          Enter your phone number to receive personalized recommendations and continue your journey
        </p>
      </div>

      <div className="w-full max-w-md mb-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-base font-medium flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Phone Number
            </Label>
            <div className="flex gap-2">
              <div className="flex items-center px-4 bg-gray-100 border border-gray-200 rounded-lg">
                <span className="text-gray-600 font-medium">+91</span>
              </div>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter 10-digit number"
                value={value || ''}
                onChange={(e) => onUpdate(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="flex-1 text-lg h-12"
                maxLength={10}
              />
            </div>
            {value && !isValidPhone && (
              <p className="text-sm text-red-500">Please enter a valid 10-digit phone number</p>
            )}
            {isValidPhone && (
              <p className="text-sm text-green-600">We&apos;ll send your recommendations via WhatsApp</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 max-w-md">
        <p className="text-sm text-blue-700">
          <strong>Why we need this:</strong> Your phone number helps us send you personalized material recommendations, price estimates, and schedule your showroom visit at your convenience.
        </p>
      </div>

      <div className="flex gap-4">
        <Button variant="outline" onClick={onPrev} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!isValidPhone}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white flex items-center gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
