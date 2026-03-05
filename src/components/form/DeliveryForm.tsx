'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Stepper from '@/components/Stepper';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';
import { saveOrder } from '@/lib/storage';
import type { Step1Data, Step2Data } from '@/lib/validation';
import type { OrderFormData } from '@/lib/types';

const STEPS = [
  { label: 'Отправитель' },
  { label: 'Получатель и посылка' },
  { label: 'Подтверждение' },
];

const DEFAULT_STEP1: Step1Data = {
  senderName: '',
  senderPhone: '',
  senderCity: '',
};

const DEFAULT_STEP2: Step2Data = {
  recipientName: '',
  destinationCity: '',
  cargoType: 'ordinary',
  weight: 0,
};

export default function DeliveryForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [step1Data, setStep1Data] = useState<Step1Data>(DEFAULT_STEP1);
  const [step2Data, setStep2Data] = useState<Step2Data>(DEFAULT_STEP2);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const combinedData: OrderFormData = {
    ...step1Data,
    ...step2Data,
  };

  const handleStep1Next = (data: Step1Data) => {
    setStep1Data(data);
    setCurrentStep(2);
  };

  const handleStep2Next = (data: Step2Data) => {
    setStep2Data(data);
    setCurrentStep(3);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate async operation
    setTimeout(() => {
      saveOrder(combinedData);
      router.push('/orders');
    }, 800);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Stepper */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4">
        <Stepper steps={STEPS} currentStep={currentStep} />
      </div>

      {/* Form card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        {currentStep === 1 && (
          <StepOne data={step1Data} onNext={handleStep1Next} />
        )}
        {currentStep === 2 && (
          <StepTwo
            data={step2Data}
            senderCity={step1Data.senderCity}
            onNext={handleStep2Next}
            onBack={() => setCurrentStep(1)}
          />
        )}
        {currentStep === 3 && (
          <StepThree
            data={combinedData}
            onSubmit={handleSubmit}
            onBack={() => setCurrentStep(2)}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </div>
  );
}

