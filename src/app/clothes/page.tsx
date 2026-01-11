import Image from "next/image";
import Link from "next/link";
import LuckyPhoto from "@/components/LuckyPhoto";

interface ClothingItem {
  name: string;
  description: string;
  emoji: string;
  sizeGuide: string;
  season: string;
  priceRange: string;
  imageUrl: string;
}

const clothingItems: ClothingItem[] = [
  {
    name: "Colorful Bandana",
    description: "Lucky's favorite! A lightweight, colorful bandana just like the orange and teal one he loves to wear. Adds personality without weighing down his beautiful coat.",
    emoji: "🎀",
    sizeGuide: "Small/Medium",
    season: "All Year",
    priceRange: "$5-15",
    imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
  },
  {
    name: "Cozy Fleece Sweater",
    description: "Perfect for keeping Lucky warm during chilly walks. Shih Tzus love soft, comfortable fabrics that don't irritate their long coat.",
    emoji: "🧥",
    sizeGuide: "Small (12-14 inch chest)",
    season: "Fall/Winter",
    priceRange: "$15-25",
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop",
  },
  {
    name: "Waterproof Rain Jacket",
    description: "Keeps Lucky dry during rainy walks. Look for jackets with easy velcro closures - perfect for a 7-year-old who might be less patient!",
    emoji: "🌧️",
    sizeGuide: "Small (12-14 inch chest)",
    season: "Spring/Fall",
    priceRange: "$20-35",
    imageUrl: "https://images.unsplash.com/photo-1518882605630-8eb7204c5917?w=400&h=300&fit=crop",
  },
  {
    name: "Breathable Summer Shirt",
    description: "Light cotton shirts protect Lucky from sun while keeping him cool. His cream coat can be sensitive to sun exposure!",
    emoji: "☀️",
    sizeGuide: "Small (12-14 inch chest)",
    season: "Summer",
    priceRange: "$10-20",
    imageUrl: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=300&fit=crop",
  },
  {
    name: "Warm Winter Coat",
    description: "A padded coat for those extra cold days. Shih Tzus were bred for Chinese palaces, not snowstorms!",
    emoji: "❄️",
    sizeGuide: "Small (12-14 inch chest)",
    season: "Winter",
    priceRange: "$25-45",
    imageUrl: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400&h=300&fit=crop",
  },
  {
    name: "Bow Tie Collar",
    description: "Dress Lucky up for special occasions! A cute bow tie attached to a comfortable collar makes for adorable photos.",
    emoji: "🎩",
    sizeGuide: "12-14 inch neck",
    season: "All Year",
    priceRange: "$10-20",
    imageUrl: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=400&h=300&fit=crop",
  },
];

export default function ClothesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#fbcfe8] to-[#99f6e4] py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="mx-auto mb-4 flex justify-center">
            <LuckyPhoto size="medium" alt="Lucky wearing his bandana" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Clothes for Lucky
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find the perfect outfits for a 7-year-old Shih Tzu! These recommendations
            are tailored for Lucky&apos;s size and beautiful cream & white coat.
          </p>
        </div>
      </section>

      {/* Size Guide with Lucky Photo */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#fce7f3] to-[#ccfbf1] rounded-xl p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <LuckyPhoto size="small" alt="Lucky modeling" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                  <span className="mr-2">📏</span> Lucky&apos;s Size Guide
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-gray-800">Chest</p>
                    <p className="text-gray-600">12-14 inches</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Neck</p>
                    <p className="text-gray-600">10-12 inches</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Back Length</p>
                    <p className="text-gray-600">10-12 inches</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Weight</p>
                    <p className="text-gray-600">10-16 lbs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clothing Items with Images */}
      <section className="py-12 px-4 bg-[#f0fdfa]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Recommended Clothing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clothingItems.map((item, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border-l-4 ${
                  index % 2 === 0 ? "border-[#fbcfe8]" : "border-[#99f6e4]"
                }`}
              >
                {/* Image */}
                <div className="relative h-48 w-full">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute top-2 right-2">
                    <span className="bg-gradient-to-r from-[#fce7f3] to-[#ccfbf1] text-gray-700 text-xs px-2 py-1 rounded-full font-semibold shadow">
                      {item.season}
                    </span>
                  </div>
                </div>
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{item.emoji}</span>
                    <h3 className="text-xl font-bold text-gray-800">
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>📐 {item.sizeGuide}</span>
                    <span className="font-semibold text-[#ec4899]">💰 {item.priceRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lucky Fashion Show Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-[#fce7f3] to-[#ccfbf1]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Lucky&apos;s Fashion Moment
          </h2>
          <p className="text-gray-600 mb-6">
            Click on Lucky to hear him show off his style!
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <LuckyPhoto size="medium" alt="Lucky in style" />
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Tips for Dressing a Shih Tzu
          </h2>
          <div className="bg-gradient-to-r from-[#fce7f3] to-[#ccfbf1] rounded-xl shadow-md p-8">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-xl mr-3">✂️</span>
                <div>
                  <strong className="text-gray-800">Watch the Coat:</strong>
                  <span className="text-gray-600"> Choose clothes that won&apos;t tangle or mat Lucky&apos;s long fur. Look for smooth linings.</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-xl mr-3">🔘</span>
                <div>
                  <strong className="text-gray-800">Easy Closures:</strong>
                  <span className="text-gray-600"> Velcro and snaps work best for Shih Tzus - especially for a patient 7-year-old like Lucky!</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-xl mr-3">🌡️</span>
                <div>
                  <strong className="text-gray-800">Temperature Matters:</strong>
                  <span className="text-gray-600"> Shih Tzus can overheat easily. Don&apos;t overdress Lucky in warm weather!</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-xl mr-3">🎨</span>
                <div>
                  <strong className="text-gray-800">Color Coordination:</strong>
                  <span className="text-gray-600"> Lucky&apos;s cream and white coat looks amazing with pastel colors like pink and teal!</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Back Link */}
      <section className="py-8 px-4 bg-[#f0fdfa]">
        <div className="max-w-4xl mx-auto text-center">
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-[#fbcfe8] to-[#99f6e4] text-gray-800 px-6 py-3 rounded-full hover:shadow-lg transition-shadow font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#fbcfe8] to-[#99f6e4] py-8">
        <div className="max-w-4xl mx-auto text-center px-4">
          <p className="text-lg text-gray-800">Made with 🐾 for Lucky</p>
          <p className="text-sm mt-2 text-gray-600">
            The best guide for a 7-year-old cream and white Shih Tzu
          </p>
        </div>
      </footer>
    </div>
  );
}
