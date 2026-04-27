export function ProfileScreen() {
  const stats = [
    { label: 'Orders', value: '24' },
    { label: 'Reviews', value: '12' },
    { label: 'Points', value: '840' },
  ];
  const recentOrders = [
    { id: 'o1', name: 'Classic Cheeseburger', date: 'Apr 25, 2026', price: '$12.99', status: 'Delivered' },
    { id: 'o2', name: 'Pepperoni Pizza', date: 'Apr 22, 2026', price: '$18.50', status: 'Delivered' },
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-2xl font-bold text-on-surface">My Profile</h1>
      </div>

      {/* Avatar & name */}
      <div className="flex flex-col items-center px-5 pb-6">
        <div className="w-20 h-20 rounded-full bg-secondary-container flex items-center justify-center mb-3">
          <svg className="w-12 h-12 text-secondary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
          </svg>
        </div>
        <h2 className="text-lg font-bold text-on-surface">Alex Johnson</h2>
        <p className="text-sm text-secondary">alex.johnson@email.com</p>
        <button className="mt-3 px-6 py-2 border border-primary text-primary text-xs font-semibold rounded-full">Edit Profile</button>
      </div>

      {/* Stats */}
      <div className="mx-5 bg-white rounded-xl border border-secondary-container p-4 grid grid-cols-3 divide-x divide-secondary-container shadow-sm">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center">
            <span className="text-xl font-bold text-on-surface">{s.value}</span>
            <span className="text-xs text-secondary mt-0.5">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="mt-6 px-5">
        <h2 className="text-base font-bold text-on-surface mb-3">Recent Orders</h2>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl border border-secondary-container p-4 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-on-surface">{order.name}</h3>
                <p className="text-xs text-secondary mt-0.5">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary">{order.price}</p>
                <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">{order.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="mt-6 mx-5 bg-white rounded-xl border border-secondary-container shadow-sm overflow-hidden">
        {[
          { icon: '📍', label: 'My Addresses' },
          { icon: '💳', label: 'Payment Methods' },
          { icon: '🔔', label: 'Notifications' },
          { icon: '⚙️', label: 'Settings' },
        ].map((item, idx, arr) => (
          <button key={item.label} className={`w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-surface-variant transition-all ${idx < arr.length - 1 ? 'border-b border-secondary-container' : ''}`}>
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm font-medium text-on-surface flex-1">{item.label}</span>
            <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>
          </button>
        ))}
      </div>
    </div>
  );
}
