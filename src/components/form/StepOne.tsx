'use client';

import { useState } from 'react';
import { step1Schema, type Step1Data, type FieldErrors } from '@/lib/validation';

interface StepOneProps {
  data: Step1Data;
  onNext: (data: Step1Data) => void;
}

export default function StepOne({ data, onNext }: StepOneProps) {
  const [form, setForm] = useState<Step1Data>(data);
  const [errors, setErrors] = useState<FieldErrors<Step1Data>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof Step1Data]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = step1Schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FieldErrors<Step1Data> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof Step1Data;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }
    onNext(result.data);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Информация об отправителе</h2>
        <p className="text-sm text-gray-500 mt-1">Укажите данные отправителя посылки</p>
      </div>

      {/* Имя */}
      <div>
        <label htmlFor="senderName" className="block text-sm font-medium text-gray-700 mb-1">
          Имя отправителя <span className="text-red-500">*</span>
        </label>
        <input
          id="senderName"
          name="senderName"
          type="text"
          value={form.senderName}
          onChange={handleChange}
          placeholder="Иванов Иван"
          autoComplete="name"
          className={`
            w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors
            ${errors.senderName
              ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200'
              : 'border-gray-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            }
          `}
        />
        {errors.senderName && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.senderName}
          </p>
        )}
      </div>

      {/* Телефон */}
      <div>
        <label htmlFor="senderPhone" className="block text-sm font-medium text-gray-700 mb-1">
          Телефон <span className="text-red-500">*</span>
        </label>
        <input
          id="senderPhone"
          name="senderPhone"
          type="tel"
          value={form.senderPhone}
          onChange={handleChange}
          placeholder="+7 (999) 123-45-67"
          autoComplete="tel"
          className={`
            w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors
            ${errors.senderPhone
              ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200'
              : 'border-gray-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            }
          `}
        />
        {errors.senderPhone ? (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.senderPhone}
          </p>
        ) : (
          <p className="mt-1 text-xs text-gray-400">Формат: +7 (XXX) XXX-XX-XX</p>
        )}
      </div>

      {/* Город отправления */}
      <div>
        <label htmlFor="senderCity" className="block text-sm font-medium text-gray-700 mb-1">
          Город отправления <span className="text-red-500">*</span>
        </label>
        <input
          id="senderCity"
          name="senderCity"
          type="text"
          value={form.senderCity}
          onChange={handleChange}
          placeholder="Москва"
          autoComplete="address-level2"
          className={`
            w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors
            ${errors.senderCity
              ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200'
              : 'border-gray-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            }
          `}
        />
        {errors.senderCity && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.senderCity}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-2.5 bg-indigo-600 text-white font-medium text-sm rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex items-center gap-2"
        >
          Далее
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </form>
  );
}

