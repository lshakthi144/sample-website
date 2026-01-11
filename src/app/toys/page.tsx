import Image from "next/image";
import Link from "next/link";
import LuckyPhoto from "@/components/LuckyPhoto";

interface ToyItem {
  name: string;
  description: string;
  emoji: string;
  activityLevel: string;
  durability: string;
  priceRange: string;
  imageUrl: string;
}

const toyItems: ToyItem[] = [
  {
    name: "Squeaky Plush Toy",
    description: "Shih Tzus love soft toys they can carry around! Look for ones with multiple squeakers to keep Lucky entertained for hours.",
    emoji: "🧸",
    activityLevel: "Low",
    durability: "Medium",
    priceRange: "$8-15",
    imageUrl: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=400&h=300&fit=crop",
  },
  {
    name: "Puzzle Feeder",
    description: "Perfect for a smart 7-year-old like Lucky! These toys dispense treats as he figures out the puzzle, keeping his mind sharp.",
    emoji: "🧩",
    activityLevel: "Low",
    durability: "High",
    priceRange: "$12-25",
    imageUrl: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop",
  },
  {
    name: "Rope Tug Toy",
    description: "Great for interactive play! Choose a smaller size appropriate for Lucky's mouth. Also helps keep teeth clean!",
    emoji: "🪢",
    activityLevel: "Medium",
    durability: "High",
    priceRange: "$5-12",
    imageUrl: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&h=300&fit=crop",
  },
  {
    name: "Small Tennis Balls",
    description: "Look for mini tennis balls sized for small breeds. Lucky can chase them around the house or yard without overexerting himself.",
    emoji: "🎾",
    activityLevel: "Medium",
    durability: "Medium",
    priceRange: "$5-10",
    imageUrl: "https://images.unsplash.com/photo-1587837073080-448bc6a2329b?w=400&h=300&fit=crop",
  },
  {
    name: "Snuffle Mat",
    description: "Hide treats in this mat and let Lucky use his nose to find them! Great mental stimulation for a mature Shih Tzu.",
    emoji: "🔍",
    activityLevel: "Low",
    durability: "High",
    priceRange: "$15-30",
    imageUrl: "https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=400&h=300&fit=crop",
  },
  {
    name: "Dental Chew Toys",
    description: "Especially important for older dogs like Lucky! These toys help clean teeth and freshen breath while he plays.",
    emoji: "🦷",
    activityLevel: "Low",
    durability: "High",
    priceRange: "$8-18",
    imageUrl: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=400&h=300&fit=crop",
  },
  {
    name: "Crinkle Toys",
    description: "The crinkle sound is irresistible to Shih Tzus! Lightweight and easy for Lucky to toss around and play with independently.",
    emoji: "📦",
    activityLevel: "Low",
    durability: "Medium",
    priceRange: "$6-12",
    imageUrl: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=300&fit=crop",
  },
  {
    name: "Treat-Dispensing Ball",
    description: "Rolls around and drops treats as Lucky plays with it. Adjustable difficulty levels for different challenge levels.",
    emoji: "⚽",
    activityLevel: "Medium",
    durability: "High",
    priceRange: "$10-20",
    imageUrl: "https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=400&h=300&fit=crop",
  },
];

export default function ToysPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#99f6e4] to-[#fbcfe8] py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="mx-auto mb-4 flex justify-center">
            <LuckyPhoto size="medium" alt="Lucky ready to play" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Toys for Lucky
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Keep Lucky entertained with toys perfect for a 7-year-old Shih Tzu!
            From gentle puzzle toys to fun squeaky friends.
          </p>
        </div>
      </section>

      {/* Activity Guide with Lucky Photo */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#ccfbf1] to-[#fce7f3] rounded-xl p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <LuckyPhoto size="small" alt="Lucky playing" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                  <span className="mr-2">💡</span> Toy Guide for Senior Shih Tzus
                </h2>
                <p className="text-gray-600 mb-4">
                  At 7 years old, Lucky is considered a mature adult. Look for toys that:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center">
                    <span className="text-xl mr-2">🧠</span>
                    <span className="text-gray-600">Stimulate his mind</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xl mr-2">🦴</span>
                    <span className="text-gray-600">Are gentle on joints</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-xl mr-2">❤️</span>
                    <span className="text-gray-600">Encourage gentle play</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toy Items with Images */}
      <section className="py-12 px-4 bg-[#fdf2f8]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Recommended Toys
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {toyItems.map((item, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border-l-4 ${
                  index % 2 === 0 ? "border-[#99f6e4]" : "border-[#fbcfe8]"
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
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold shadow ${
                      item.activityLevel === "Low"
                        ? "bg-[#ccfbf1] text-gray-700"
                        : "bg-[#fce7f3] text-gray-700"
                    }`}>
                      {item.activityLevel} Activity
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
                    <span>🛡️ {item.durability} Durability</span>
                    <span className="font-semibold text-[#14b8a6]">💰 {item.priceRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lucky Playtime Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-[#ccfbf1] to-[#fce7f3]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Lucky&apos;s Playtime!
          </h2>
          <p className="text-gray-600 mb-6">
            Click on Lucky to hear his excited bark!
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <LuckyPhoto size="medium" alt="Lucky playing" />
          </div>
        </div>
      </section>

      {/* Play Tips */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Playtime Tips for Lucky
          </h2>
          <div className="bg-gradient-to-r from-[#ccfbf1] to-[#fce7f3] rounded-xl shadow-md p-8">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-xl mr-3">⏰</span>
                <div>
                  <strong className="text-gray-800">Short Sessions:</strong>
                  <span className="text-gray-600"> At 7 years old, Lucky may tire more quickly. Keep play sessions to 10-15 minutes.</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-xl mr-3">🔄</span>
                <div>
                  <strong className="text-gray-800">Rotate Toys:</strong>
                  <span className="text-gray-600"> Keep things interesting by rotating toys every few days. It&apos;s like getting new toys!</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-xl mr-3">👀</span>
                <div>
                  <strong className="text-gray-800">Supervise Play:</strong>
                  <span className="text-gray-600"> Always watch Lucky with new toys to make sure they&apos;re safe and appropriate.</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-xl mr-3">🧹</span>
                <div>
                  <strong className="text-gray-800">Keep Toys Clean:</strong>
                  <span className="text-gray-600"> Regularly wash plush toys and clean hard toys to keep Lucky healthy.</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-xl mr-3">📏</span>
                <div>
                  <strong className="text-gray-800">Size Matters:</strong>
                  <span className="text-gray-600"> Choose toys sized for small breeds - too big and Lucky can&apos;t play, too small is a choking hazard.</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Back Link */}
      <section className="py-8 px-4 bg-[#fdf2f8]">
        <div className="max-w-4xl mx-auto text-center">
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-[#99f6e4] to-[#fbcfe8] text-gray-800 px-6 py-3 rounded-full hover:shadow-lg transition-shadow font-medium"
          >
            ← Back to Home
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#99f6e4] to-[#fbcfe8] py-8">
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
