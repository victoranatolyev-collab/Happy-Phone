'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getOrderById, deleteOrder } from '@/lib/storage';
import type { Order } from '@/lib/types';
import {
  CARGO_TYPE_LABELS,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_COLORS,
} from '@/lib/types';
import Dialog from '@/components/Dialog';

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

interface DetailRowProps {
  label: string;
  value: string;
  highlight?: boolean;
}

function DetailRow({ label, value, highlight }: DetailRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500 sm:w-44 shrink-0">{label}</span>
      <span className={`text-sm font-medium ${highlight ? 'text-indigo-700' : 'text-gray-900'}`}>
        {value}
      </span>
    </div>
  );
}

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    const found = getOrderById(id);
    setOrder(found);
  }, [id]);

  const handleDelete = () => {
    if (!order) return;
    deleteOrder(order.id);
    router.push('/orders');
  };

  // Loading
  if (order === undefined) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-48" />
          <div className="bg-white rounded-2xl h-64 border border-gray-200" />
        </div>
      </div>
    );
  }

  // Not found
  if (order === null) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Заявка не найдена</h1>
        <p className="text-gray-500 text-sm mb-6">Возможно, она была удалена</p>
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          К списку заявок
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Back button */}
      <Link
        href="/orders"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 mb-6 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Назад к списку
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-gray-900">Заявка</h1>
            <span className="text-sm font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
              #{order.id.slice(0, 8)}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${ORDER_STATUS_COLORS[order.status]}`}>
              {ORDER_STATUS_LABELS[order.status]}
            </span>
            <span className="text-sm text-gray-400">{formatDate(order.createdAt)}</span>
          </div>
        </div>
        <button
          onClick={() => setShowDeleteDialog(true)}
          className="inline-flex items-center gap-2 px-4 py-2 border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors self-start"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Удалить заявку
        </button>
      </div>

      {/* Route banner */}
      <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100 mb-6">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-indigo-400 font-medium uppercase tracking-wide mb-1">Откуда</p>
          <p className="text-lg font-bold text-gray-900 truncate">{order.senderCity}</p>
        </div>
        <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
        <div className="flex-1 min-w-0 text-right">
          <p className="text-xs text-indigo-400 font-medium uppercase tracking-wide mb-1">Куда</p>
          <p className="text-lg font-bold text-gray-900 truncate">{order.destinationCity}</p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-4">
        {/* Sender */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-3 bg-indigo-50 border-b border-gray-200">
            <h2 className="text-xs font-semibold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Отправитель
            </h2>
          </div>
          <div className="px-5">
            <DetailRow label="Имя" value={order.senderName} />
            <DetailRow label="Телефон" value={order.senderPhone} />
            <DetailRow label="Город отправления" value={order.senderCity} highlight />
          </div>
        </div>

        {/* Recipient */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-3 bg-indigo-50 border-b border-gray-200">
            <h2 className="text-xs font-semibold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Получатель
            </h2>
          </div>
          <div className="px-5">
            <DetailRow label="Имя получателя" value={order.recipientName} />
            <DetailRow label="Город назначения" value={order.destinationCity} highlight />
          </div>
        </div>

        {/* Package */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-3 bg-indigo-50 border-b border-gray-200">
            <h2 className="text-xs font-semibold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              Посылка
            </h2>
          </div>
          <div className="px-5">
            <DetailRow label="Тип груза" value={CARGO_TYPE_LABELS[order.cargoType]} />
            <DetailRow label="Вес" value={`${order.weight} кг`} />
          </div>
        </div>
      </div>

      {/* Delete dialog */}
      <Dialog
        isOpen={showDeleteDialog}
        title="Удалить заявку?"
        message={`Заявка ${order.senderCity} → ${order.destinationCity} будет удалена безвозвратно.`}
        confirmLabel="Удалить"
        cancelLabel="Отмена"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
}

