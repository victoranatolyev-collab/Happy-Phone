export type CargoType = 'documents' | 'fragile' | 'ordinary';
export type OrderStatus = 'pending' | 'in_transit' | 'delivered';

export const CARGO_TYPE_LABELS: Record<CargoType, string> = {
  documents: 'Документы',
  fragile: 'Хрупкое',
  ordinary: 'Обычное',
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Ожидает',
  in_transit: 'В пути',
  delivered: 'Доставлено',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  in_transit: 'bg-blue-100 text-blue-800',
  delivered: 'bg-green-100 text-green-800',
};

export interface OrderFormData {
  senderName: string;
  senderPhone: string;
  senderCity: string;
  recipientName: string;
  destinationCity: string;
  cargoType: CargoType;
  weight: number;
}

export interface Order extends OrderFormData {
  id: string;
  createdAt: string;
  status: OrderStatus;
}

