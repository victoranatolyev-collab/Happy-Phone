'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import OrderCard from '@/components/orders/OrderCard';
import Dialog from '@/components/Dialog';
import { getOrders, deleteOrder } from '@/lib/storage';
import type { Order, CargoType } from '@/lib/types';
import { CARGO_TYPE_LABELS } from '@/lib/types';

const CARGO_FILTER_OPTIONS: Array<{ value: CargoType | 'all'; label: string }> = [
  { value: 'all', label: 'Все типы' },
  { value: 'documents', label: CARGO_TYPE_LABELS.documents },
  { value: 'fragile', label: CARGO_TYPE_LABELS.fragile },
  { value: 'ordinary', label: CARGO_TYPE_LABELS.ordinary },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState('');
  const [cargoFilter, setCargoFilter] = useState<CargoType | 'all'>('all');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setOrders(getOrders());
    setMounted(true);
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchLower = search.toLowerCase().trim();
      const matchesSearch =
        !searchLower ||
        order.recipientName.toLowerCase().includes(searchLower) ||
        order.destinationCity.toLowerCase().includes(searchLower);
      const matchesCargo = cargoFilter === 'all' || order.cargoType === cargoFilter;
      return matchesSearch && matchesCargo;
    });
  }, [orders, search, cargoFilter]);

  const handleDeleteConfirm = () => {
    if (!deleteId) return;
    deleteOrder(deleteId);
    setOrders((prev) => prev.filter((o) => o.id !== deleteId));
    setDeleteId(null);
  };

  const orderToDelete = orders.find((o) => o.id === deleteId);

  if (!mounted) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl h-36 border border-gray-200" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">История заявок</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {orders.length === 0
              ? 'Нет оформленных заявок'
              : `Всего заявок: ${orders.length}`}
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Новая заявка
        </Link>
      </div>

      {/* Search & Filters */}
      {orders.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск по имени получателя или городу..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 bg-white text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Cargo filter */}
          <div className="flex gap-2 flex-wrap">
            {CARGO_FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setCargoFilter(opt.value)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  cargoFilter === opt.value
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white border border-gray-300 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Orders list */}
      {orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Нет заявок</h2>
          <p className="text-gray-500 text-sm mb-6">Вы ещё не оформляли заявки на доставку</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Оформить первую заявку
          </Link>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Ничего не найдено</h2>
          <p className="text-gray-500 text-sm mb-4">Попробуйте изменить поисковый запрос или фильтры</p>
          <button
            onClick={() => { setSearch(''); setCargoFilter('all'); }}
            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onDelete={(id) => setDeleteId(id)}
            />
          ))}
        </div>
      )}

      {/* Delete confirmation dialog */}
      <Dialog
        isOpen={!!deleteId}
        title="Удалить заявку?"
        message={
          orderToDelete
            ? `Заявка ${orderToDelete.senderCity} → ${orderToDelete.destinationCity} будет удалена безвозвратно.`
            : 'Заявка будет удалена безвозвратно.'
        }
        confirmLabel="Удалить"
        cancelLabel="Отмена"
        variant="danger"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

