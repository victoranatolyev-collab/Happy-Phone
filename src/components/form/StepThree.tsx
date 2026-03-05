'use client';

import { useState } from 'react';
import { CARGO_TYPE_LABELS, type OrderFormData } from '@/lib/types';

interface StepThreeProps {
  data: OrderFormData;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

interface SummaryRowProps {
  label: string;
  value: string;
}

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex justify-between items-start py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500 shrink-0 mr-4">{label}</span>
      <span className="text-sm font-medium text-gray-900 text-right">{value}</span>
    </div>
  );
}

export default function StepThree({ data, onSubmit, onBack, isSubmitting }: StepThreeProps) {
  const [agreed, setAgreed] = useState(false);
  const [showAgreementError, setShowAgreementError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      setShowAgreementError(true);
      return;
    }
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Подтверждение заявки</h2>
        <p className="text-sm text-gray-500 mt-1">Проверьте введённые данные перед отправкой</p>
      </div>

      {/* Summary */}
      <div className="rounded-xl bg-gray-50 border border-gray-200 overflow-hidden">
        {/* Sender section */}
        <div className="px-4 py-3 bg-indigo-50 border-b border-gray-200">
          <h3 className="text-xs font-semibold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Отправитель
          </h3>
        </div>
        <div className="px-4">
          <SummaryRow label="Имя" value={data.senderName} />
          <SummaryRow label="Телефон" value={data.senderPhone} />
          <SummaryRow label="Город отправления" value={data.senderCity} />
        </div>

        {/* Recipient section */}
        <div className="px-4 py-3 bg-indigo-50 border-t border-b border-gray-200">
          <h3 className="text-xs font-semibold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Получатель
          </h3>
        </div>
        <div className="px-4">
          <SummaryRow label="Имя" value={data.recipientName} />
          <SummaryRow label="Город назначения" value={data.destinationCity} />
        </div>

        {/* Package section */}
        <div className="px-4 py-3 bg-indigo-50 border-t border-b border-gray-200">
          <h3 className="text-xs font-semibold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Посылка
          </h3>
        </div>
        <div className="px-4">
          <SummaryRow label="Тип груза" value={CARGO_TYPE_LABELS[data.cargoType]} />
          <SummaryRow label="Вес" value={`${data.weight} кг`} />
        </div>
      </div>

      {/* Route visual */}
      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
        <div className="text-center flex-1 min-w-0">
          <p className="text-xs text-gray-500 mb-1">Откуда</p>
          <p className="text-sm font-semibold text-gray-900 truncate">{data.senderCity}</p>
        </div>
        <div className="flex-shrink-0 text-indigo-400">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
        <div className="text-center flex-1 min-w-0">
          <p className="text-xs text-gray-500 mb-1">Куда</p>
          <p className="text-sm font-semibold text-gray-900 truncate">{data.destinationCity}</p>
        </div>
      </div>

      {/* Agreement checkbox */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative mt-0.5">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (e.target.checked) setShowAgreementError(false);
              }}
              className="sr-only"
            />
            <div
              className={`
                w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
                ${agreed
                  ? 'bg-indigo-600 border-indigo-600'
                  : showAgreementError
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-300 bg-white group-hover:border-indigo-400'
                }
              `}
            >
              {agreed && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
          <span className="text-sm text-gray-600 leading-5">
            Я согласен с{' '}
            <span className="text-indigo-600 font-medium">условиями обработки данных</span>{' '}
            и{' '}
            <span className="text-indigo-600 font-medium">правилами доставки</span>
          </span>
        </label>
        {showAgreementError && (
          <p className="mt-2 text-xs text-red-600 flex items-center gap-1 ml-8">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Необходимо принять условия
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="px-6 py-2.5 border border-gray-300 text-gray-700 font-medium text-sm rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 flex items-center gap-2 disabled:opacity-50"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Назад
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 bg-indigo-600 text-white font-medium text-sm rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Отправка...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Отправить заявку
            </>
          )}
        </button>
      </div>
    </form>
  );
}

