import DeliveryForm from '@/components/form/DeliveryForm';

export default function HomePage() {
  return (
    <div className="py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Оформление заявки на доставку
          </h1>
          <p className="text-gray-500 text-base">
            Заполните форму в 3 шага и отправьте посылку по всей России
          </p>
        </div>

        <DeliveryForm />
      </div>
    </div>
  );
}
