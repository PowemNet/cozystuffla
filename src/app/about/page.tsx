export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 space-y-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">About Us</h1>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-8"></div>
          </div>
          
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p className="text-xl font-semibold text-gray-900">
              Welcome to Cozy Stuff LA! 🕯️
            </p>
            
            <p>
              We create handcrafted candles and DIY items with love and care 
              right here in Los Angeles. Every piece that leaves our workshop 
              carries a part of our passion for creating beautiful, functional art.
            </p>
            
            <p>
              Each item is unique and carefully crafted to bring warmth and 
              coziness to your home. We believe in the power of handmade goods 
              to create connections and memories.
            </p>
            
            <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-lg">
              <p className="font-semibold text-gray-900">
                Thank you for supporting small, handmade businesses! Your support 
                means the world to us and helps keep traditional craftsmanship alive.
              </p>
            </div>
            
            <div className="pt-6 text-center">
              <p className="text-amber-600 font-semibold text-xl">
                Made with ❤️ in Los Angeles
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

