export default function RestaurantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <aside className="w-64 bg-white shadow-md min-h-screen">
          <div className="p-6">
            <h2 className="text-xl font-bold">Restaurant Dashboard</h2>
          </div>
          <nav className="px-4">
            <ul className="space-y-2">
              <li>
                <a href="/dashboard/restaurant" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                  Home
                </a>
              </li>
            </ul>
          </nav>
        </aside>
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

