import Image from "next/image";
import Link from "next/link";
import LuckyPhoto from "@/components/LuckyPhoto";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#fbcfe8] to-[#99f6e4] py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="mx-auto mb-6">
            <LuckyPhoto
              size="large"
              alt="Lucky the Shih Tzu - a cream and white dog with big brown eyes and a colorful bandana"
            />
          </div>
          <p className="text-sm text-gray-500 mb-4">Click on Lucky to hear him bark!</p>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Meet Lucky!
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            A 7-Year-Old Cream & White Shih Tzu
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Welcome to Lucky&apos;s official guide! Here you&apos;ll find everything you need
            to know about this adorable Shih Tzu, including the best clothes, toys,
            and accessories perfect for him.
          </p>
        </div>
      </section>

      {/* Quick Stats with Lucky Photos */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#fce7f3] rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl mb-2">🎂</div>
              <h3 className="font-bold text-lg text-gray-800">Age</h3>
              <p className="text-gray-600">7 Years Old</p>
            </div>
            <div className="bg-[#ccfbf1] rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl mb-2">🐕</div>
              <h3 className="font-bold text-lg text-gray-800">Breed</h3>
              <p className="text-gray-600">Shih Tzu</p>
            </div>
            <div className="bg-[#fce7f3] rounded-xl shadow-md p-6 text-center">
              <div className="text-4xl mb-2">🎨</div>
              <h3 className="font-bold text-lg text-gray-800">Colors</h3>
              <p className="text-gray-600">Cream & White</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories with Photos */}
      <section className="py-12 px-4 bg-[#f0fdfa]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Explore Lucky&apos;s Guide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/clothes" className="group">
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group-hover:scale-105 transform transition-transform border-2 border-[#fbcfe8]">
                <div className="relative h-48 w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=400&fit=crop"
                    alt="Dog wearing clothes"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-6 text-center">
                  <div className="text-4xl mb-2">👕</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Clothes</h3>
                  <p className="text-gray-600">
                    Discover adorable outfits perfect for a Shih Tzu like Lucky!
                    From cozy sweaters to stylish bandanas.
                  </p>
                </div>
              </div>
            </Link>
            <Link href="/toys" className="group">
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group-hover:scale-105 transform transition-transform border-2 border-[#99f6e4]">
                <div className="relative h-48 w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=600&h=400&fit=crop"
                    alt="Dog toys"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-6 text-center">
                  <div className="text-4xl mb-2">🎾</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Toys</h3>
                  <p className="text-gray-600">
                    Find the best toys to keep Lucky entertained and active!
                    From squeaky toys to puzzle feeders.
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Lucky Photo Gallery */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Lucky&apos;s Photo Gallery
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="transform rotate-2 hover:rotate-0 transition-transform text-center">
              <LuckyPhoto size="medium" alt="Lucky barking" sound="bark" />
              <p className="mt-2 text-sm text-gray-500">Bark!</p>
            </div>
            <div className="transform -rotate-2 hover:rotate-0 transition-transform text-center">
              <LuckyPhoto size="medium" alt="Lucky growling" sound="growl" />
              <p className="mt-2 text-sm text-gray-500">Growl!</p>
            </div>
            <div className="transform rotate-1 hover:rotate-0 transition-transform text-center">
              <LuckyPhoto size="medium" alt="Lucky whining" sound="whine" />
              <p className="mt-2 text-sm text-gray-500">Whine!</p>
            </div>
          </div>
          <p className="text-center text-gray-500 mt-4 text-sm">
            Click on each photo to hear Lucky make different sounds!
          </p>
        </div>
      </section>

      {/* Fun Facts */}
      <section className="py-12 px-4 bg-[#fdf2f8]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Fun Facts About Lucky
          </h2>
          <div className="bg-gradient-to-r from-[#fce7f3] to-[#ccfbf1] rounded-xl shadow-md p-8">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-2xl mr-4">🦁</span>
                <div>
                  <strong className="text-gray-800">Royal Heritage:</strong>
                  <span className="text-gray-600"> Shih Tzus were bred to be companions for Chinese royalty!</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">👅</span>
                <div>
                  <strong className="text-gray-800">Always Smiling:</strong>
                  <span className="text-gray-600"> Lucky loves to show off that adorable tongue and big smile!</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">🥰</span>
                <div>
                  <strong className="text-gray-800">Super Friendly:</strong>
                  <span className="text-gray-600"> Shih Tzus are known for their affectionate nature - Lucky never meets a stranger!</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">✨</span>
                <div>
                  <strong className="text-gray-800">Beautiful Coat:</strong>
                  <span className="text-gray-600"> Lucky&apos;s gorgeous cream and white coat is soft and hypoallergenic!</span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">🎀</span>
                <div>
                  <strong className="text-gray-800">Fashion Forward:</strong>
                  <span className="text-gray-600"> Lucky loves wearing his colorful bandanas - they match his big personality!</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Lucky Card */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#fce7f3] to-[#ccfbf1] rounded-xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <LuckyPhoto size="medium" alt="Lucky portrait" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Get to Know Lucky Better!
                </h2>
                <p className="text-gray-600 mb-4">
                  Learn more about Lucky&apos;s personality, care needs, and what makes
                  Shih Tzus such wonderful companions.
                </p>
                <Link
                  href="/about"
                  className="inline-block bg-white text-gray-800 px-6 py-3 rounded-full hover:shadow-lg transition-shadow font-medium border-2 border-[#fbcfe8]"
                >
                  About Lucky →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Teaser */}
      <section className="py-12 px-4 bg-[#ccfbf1]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            That Face Though!
          </h2>
          <p className="text-gray-600 mb-6">
            With those big brown eyes and happy smile, Lucky is always ready for the camera!
          </p>
          <div className="mx-auto transform rotate-3 hover:rotate-0 transition-transform">
            <LuckyPhoto size="large" alt="Lucky smiling" />
          </div>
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
