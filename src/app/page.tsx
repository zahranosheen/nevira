export default function HomePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ✅ Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Mobile World</h1>
          <p className="text-lg">
            Discover the latest smartphones and accessories at unbeatable prices.
          </p>
        </div>
      </section>

      {/* ✅ Featured Mobiles */}
      <section className="py-16 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-8">
            Featured Mobiles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mobile 1 */}
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <img
                src="https://via.placeholder.com/200x200"
                alt="Mobile 1"
                className="mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">iPhone 14 Pro</h3>
              <p className="text-gray-600">Rs. 250,000</p>
            </div>

            {/* Mobile 2 */}
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <img
                src="https://via.placeholder.com/200x200"
                alt="Mobile 2"
                className="mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">Samsung S23 Ultra</h3>
              <p className="text-gray-600">Rs. 220,000</p>
            </div>

            {/* Mobile 3 */}
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <img
                src="https://via.placeholder.com/200x200"
                alt="Mobile 3"
                className="mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold">OnePlus 11</h3>
              <p className="text-gray-600">Rs. 180,000</p>
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Contact Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">Contact Us</h2>
          <p className="text-lg text-gray-700">
            📞 Call: +92 300 1234567 | 📧 Email: info@mobileworld.com
          </p>
        </div>
      </section>
    </div>
  );
}
