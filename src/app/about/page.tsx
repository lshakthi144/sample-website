import Image from "next/image";
import Link from "next/link";
import LuckyPhoto from "@/components/LuckyPhoto";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#fbcfe8] to-[#99f6e4] py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="mx-auto mb-4 flex justify-center">
            <LuckyPhoto size="small" alt="Lucky the Shih Tzu" className="w-32 h-32" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            About Lucky
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get to know this adorable 7-year-old cream and white Shih Tzu!
          </p>
        </div>
      </section>

      {/* Lucky's Profile */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-[#fbcfe8]">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
              <div className="flex-shrink-0">
                <LuckyPhoto size="medium" alt="Lucky with his tongue out" className="rounded-2xl border-4 border-[#99f6e4]" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-800">Lucky</h2>
                <p className="text-gray-600 text-lg mb-2">The Best Boy</p>
                <p className="text-gray-600">
                  With his beautiful cream and white coat, big expressive brown eyes,
                  and that adorable tongue always ready to give kisses, Lucky is the
                  perfect Shih Tzu companion!
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#fce7f3] rounded-lg p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Profile</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <span className="text-xl mr-3">🐕</span>
                    <span className="text-gray-600"><strong>Breed:</strong> Shih Tzu</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">🎂</span>
                    <span className="text-gray-600"><strong>Age:</strong> 7 years old</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">🎨</span>
                    <span className="text-gray-600"><strong>Colors:</strong> Cream & White</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">📏</span>
                    <span className="text-gray-600"><strong>Size:</strong> Small (typical Shih Tzu)</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">👀</span>
                    <span className="text-gray-600"><strong>Eyes:</strong> Big, beautiful brown</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#ccfbf1] rounded-lg p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Personality</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <span className="text-xl mr-3">🥰</span>
                    <span className="text-gray-600">Affectionate & Loving</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">😊</span>
                    <span className="text-gray-600">Friendly with everyone</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">👅</span>
                    <span className="text-gray-600">Always ready for kisses</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">🎀</span>
                    <span className="text-gray-600">Loves wearing bandanas</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-xl mr-3">📸</span>
                    <span className="text-gray-600">Natural photo model</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Shih Tzus */}
      <section className="py-12 px-4 bg-[#f0fdfa]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            About the Shih Tzu Breed
          </h2>
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                  <span className="mr-2">📜</span> History
                </h3>
                <p className="text-gray-600">
                  Shih Tzus, meaning &quot;lion dog&quot; in Chinese, were bred as companion dogs for Chinese royalty
                  for over 1,000 years. They were treasured by emperors and kept in palaces, where they lived
                  lives of luxury. Lucky carries on this noble heritage!
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                  <span className="mr-2">🐾</span> Characteristics
                </h3>
                <p className="text-gray-600">
                  Shih Tzus are known for their beautiful flowing coats, which come in many colors including
                  cream and white like Lucky. They have a distinctive pushed-in face, large round eyes, and
                  a tail that curls over their back. Their coat is actually hair, not fur, making them
                  hypoallergenic!
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                  <span className="mr-2">❤️</span> Temperament
                </h3>
                <p className="text-gray-600">
                  Shih Tzus are friendly, affectionate, and outgoing. They love people and get along well
                  with other animals. They&apos;re not particularly athletic but enjoy short walks and play
                  sessions. At 7 years old, Lucky is in the prime of his life - mature but still playful!
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                  <span className="mr-2">⏰</span> Life Stage
                </h3>
                <p className="text-gray-600">
                  At 7 years old, Lucky is considered a mature adult. Shih Tzus typically live 10-18 years,
                  so Lucky has many happy years ahead! At this age, it&apos;s important to keep him active,
                  maintain regular vet checkups, and provide proper nutrition for a senior-leaning dog.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Tips */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Caring for Lucky
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#fce7f3] rounded-xl shadow-md p-6">
              <div className="text-3xl mb-3">✨</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Grooming</h3>
              <p className="text-gray-600 text-sm">
                Lucky&apos;s beautiful cream and white coat needs daily brushing to prevent mats and tangles.
                Regular baths every 3-4 weeks keep him looking and smelling fresh!
              </p>
            </div>

            <div className="bg-[#ccfbf1] rounded-xl shadow-md p-6">
              <div className="text-3xl mb-3">🏃</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Exercise</h3>
              <p className="text-gray-600 text-sm">
                Lucky needs about 20-30 minutes of exercise daily. Short walks and indoor play sessions
                are perfect for a Shih Tzu&apos;s activity level.
              </p>
            </div>

            <div className="bg-[#ccfbf1] rounded-xl shadow-md p-6">
              <div className="text-3xl mb-3">🍖</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Diet</h3>
              <p className="text-gray-600 text-sm">
                As a 7-year-old, Lucky may benefit from senior dog food formulated for small breeds.
                Watch portion sizes - Shih Tzus can easily gain weight!
              </p>
            </div>

            <div className="bg-[#fce7f3] rounded-xl shadow-md p-6">
              <div className="text-3xl mb-3">🏥</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Health</h3>
              <p className="text-gray-600 text-sm">
                Regular vet checkups are important, especially at Lucky&apos;s age. Watch for common Shih Tzu
                issues like eye problems, dental health, and breathing in hot weather.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="py-12 px-4 bg-gradient-to-r from-[#fce7f3] to-[#ccfbf1]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Explore More
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/clothes" className="group">
              <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition-shadow group-hover:scale-105 transform transition-transform">
                <div className="text-4xl mb-3">👕</div>
                <h3 className="text-xl font-bold text-gray-800">Clothes for Lucky</h3>
                <p className="text-gray-600 text-sm">Find the perfect outfits!</p>
              </div>
            </Link>

            <Link href="/toys" className="group">
              <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition-shadow group-hover:scale-105 transform transition-transform">
                <div className="text-4xl mb-3">🎾</div>
                <h3 className="text-xl font-bold text-gray-800">Toys for Lucky</h3>
                <p className="text-gray-600 text-sm">Keep him entertained!</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Back Link */}
      <section className="py-8 px-4 bg-white">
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
