'use client';

import { useState } from 'react';
import { step2Schema, type Step2Data, type FieldErrors } from '@/lib/validation';
import { CARGO_TYPE_LABELS, type CargoType } from '@/lib/types';

interface StepTwoProps {
  data: Step2Data;
  senderCity: string;
  onNext: (data: Step2Data) => void;
  onBack: () => void;
}

const CARGO_TYPES: CargoType[] = ['documents', 'fragile', 'ordinary'];

const CARGO_ICONS: Record<CargoType, React.ReactNode> = {
  documents: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  fragile: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  ),
  ordinary: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
};

export default function StepTwo({ data, senderCity, onNext, onBack }: StepTwoProps) {
  const [form, setForm] = useState<Step2Data>(data);
  const [errors, setErrors] = useState<FieldErrors<Step2Data>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value,
    }));
    if (errors[name as keyof Step2Data]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCargoSelect = (cargoType: CargoType) => {
    setForm((prev) => ({ ...prev, cargoType }));
    if (errors.cargoType) {
      setErrors((prev) => ({ ...prev, cargoType: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = step2Schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FieldErrors<Step2Data> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof Step2Data;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    // Validate city is not same as sender
    if (result.data.destinationCity.trim().toLowerCase() === senderCity.trim().toLowerCase()) {
      setErrors((prev) => ({
        ...prev,
        destinationCity: 'Город назначения не может совпадать с городом отправления',
      }));
      return;
    }

    onNext(result.data);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Получатель и посылка</h2>
        <p className="text-sm text-gray-500 mt-1">Укажите данные получателя и параметры груза</p>
      </div>

      {/* Имя получателя */}
      <div>
        <label htmlFor="recipientName" className="block text-sm font-medium text-gray-700 mb-1">
          Имя получателя <span className="text-red-500">*</span>
        </label>
        <input
          id="recipientName"
          name="recipientName"
          type="text"
          value={form.recipientName}
          onChange={handleChange}
          placeholder="Петров Пётр"
          className={`
            w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors
            ${errors.recipientName
              ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200'
              : 'border-gray-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            }
          `}
        />
        {errors.recipientName && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.recipientName}
          </p>
        )}
      </div>

      {/* Город назначения */}
      <div>
        <label htmlFor="destinationCity" className="block text-sm font-medium text-gray-700 mb-1">
          Город назначения <span className="text-red-500">*</span>
        </label>
        <input
          id="destinationCity"
          name="destinationCity"
          type="text"
          value={form.destinationCity}
          onChange={handleChange}
          placeholder="Санкт-Петербург"
          className={`
            w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors
            ${errors.destinationCity
              ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200'
              : 'border-gray-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
            }
          `}
        />
        {errors.destinationCity && (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.destinationCity}
          </p>
        )}
        {senderCity && (
          <p className="mt-1 text-xs text-gray-400">
            Отправление из: <span className="font-medium text-gray-600">{senderCity}</span>
          </p>
        )}
      </div>

      {/* Тип груза */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Тип груза <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {CARGO_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => handleCargoSelect(type)}
              className={`
                flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all text-sm font-medium
                ${form.cargoType === type
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                }
              `}
            >
              <span className={form.cargoType === type ? 'text-indigo-600' : 'text-gray-400'}>
                {CARGO_ICONS[type]}
              </span>
              {CARGO_TYPE_LABELS[type]}
            </button>
          ))}
        </div>
        {errors.cargoType && (
          <p className="mt-1 text-xs text-red-600">{errors.cargoType}</p>
        )}
      </div>

      {/* Вес */}
      <div>
        <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">
          Вес, кг <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            id="weight"
            name="weight"
            type="number"
            step="0.1"
            min="0.1"
            max="30"
            value={form.weight || ''}
            onChange={handleChange}
            placeholder="0.0"
            className={`
              w-full px-4 py-2.5 pr-12 rounded-lg border text-sm outline-none transition-colors
              ${errors.weight
                ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                : 'border-gray-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
              }
            `}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none">
            кг
          </span>
        </div>
        {errors.weight ? (
          <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.weight}
          </p>
        ) : (
          <p className="mt-1 text-xs text-gray-400">От 0.1 до 30 кг</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Назад
        </button>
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

