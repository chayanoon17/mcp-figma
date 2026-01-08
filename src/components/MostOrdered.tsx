'use client';

const foodItems = [
  { name: 'Fresh Salad Bowl', price: 'IDR 45.000', emoji: '🥗' },
  { name: 'Chicken Noodles', price: 'IDR 75.000', emoji: '🍜' },
  { name: 'Smoothie Fruits', price: 'IDR 45.000', emoji: '🍹' },
  { name: 'Hot Chicken Wings', price: 'IDR 45.000', emoji: '🍗' },
];

export default function MostOrdered() {
  return (
    <div className="bg-white rounded-lg p-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-sm text-black font-normal">Most Ordered Food</h3>
        <p className="text-xs text-black/50 mt-1">Adipiscing elit, sed do eiusmod tempor</p>
      </div>

      {/* Food List */}
      <div className="space-y-0">
        {foodItems.map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-between py-4 ${
              index < foodItems.length - 1 ? 'border-b border-border-divider/80' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-lg">
                {item.emoji}
              </div>
              <span className="text-xs text-muted">{item.name}</span>
            </div>
            <span className="text-xs text-muted/70">{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

