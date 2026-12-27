
import Image from "next/image";
import Link from "next/link";

const facilities = [
  {
    icon: "📚",
    title: "विद्यालय पुस्तकालय",
    description: "पठनपाठन, अध्ययन तथा ज्ञान अभिवृद्धिका लागि पुस्तकालय।",
  },
  {
    icon: "🏟️",
    title: "खेलमैदान",
    description: "खेलकुद, शारीरिक विकास र विद्यार्थीको प्रतिभा प्रस्फुटनका लागि।",
  },
  {
    icon: "🔬",
    title: "विज्ञान प्रयोगशाला",
    description: "प्रयोगात्मक सिकाइ तथा वैज्ञानिक सोच विकासका लागि।",
  },
  {
    icon: "💻",
    title: "कम्प्युटर प्रयोगशाला",
    description: "सूचना प्रविधि तथा कम्प्युटरसम्बन्धी व्यावहारिक ज्ञानका लागि।",
  },
  {
    icon: "🚰",
    title: "खानेपानी सुविधा",
    description: "विद्यार्थी तथा विद्यालय परिवारका लागि खानेपानीको सुविधा।",
  },
  {
    icon: "🎓",
    title: "छात्रवृत्ति कार्यक्रम",
    description: "विद्यार्थीलाई अध्ययनमा प्रोत्साहन तथा सहयोग गर्ने कार्यक्रम।",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="/472311420_1044016231078464_8829769530092664857_n.jpg"
              alt="विद्यालयको लोगो"
              width={85}
              height={85}
              className="object-contain"
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-blue-900">
                श्री जनता माध्यमिक विद्यालय
              </h1>
              <p className="text-sm text-gray-600">
                खुदुनाबारी, अर्जुनधारा–३, झापा, नेपाल
              </p>
            </div>
          </div>

          <Link
            href="/login"
            className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold"
          >
            विद्यालय पोर्टल लगइन
          </Link>
        </div>

        <nav className="bg-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-5 py-3 flex flex-wrap gap-6 text-sm">
            <a href="#home" className="hover:text-yellow-300">गृहपृष्ठ</a>
            <a href="#about" className="hover:text-yellow-300">विद्यालय परिचय</a>
            <a href="#history" className="hover:text-yellow-300">ऐतिहासिक पृष्ठभूमि</a>
            <a href="#facilities" className="hover:text-yellow-300">हाम्रा सुविधाहरू</a>
            <a href="#teachers" className="hover:text-yellow-300">हाम्रा शिक्षकहरू</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="bg-gradient-to-r from-blue-950 to-blue-700 text-white"
      >
        <div className="max-w-7xl mx-auto px-5 py-24 text-center">
          <p className="text-yellow-300 font-semibold mb-4">
            ज्ञान, अनुशासन र उत्कृष्टताको प्रतिबद्धता
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            श्री जनता माध्यमिक विद्यालय
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            गुणस्तरीय शिक्षा, नैतिक मूल्य र व्यावहारिक सीपमार्फत
            सक्षम, सिर्जनशील र जिम्मेवार नागरिक निर्माण हाम्रो लक्ष्य।
          </p>
          <div className="mt-9">
            <Link
              href="/login"
              className="inline-block bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold px-8 py-3 rounded-lg"
            >
              विद्यालय पोर्टलमा प्रवेश गर्नुहोस्
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
            हाम्रो विद्यालयको परिचय
          </h2>
          <div className="text-gray-700 text-lg leading-9 text-justify space-y-5">
            <p>
              श्री जनता माध्यमिक विद्यालय, खुदुनाबारी, अर्जुनधारा–३,
              झापा यस क्षेत्रको शैक्षिक विकासमा महत्वपूर्ण योगदान
              पुर्‍याउँदै आएको एक सामुदायिक शैक्षिक संस्था हो।
              वि.सं. २०१२ सालमा स्थापना भएको यस विद्यालयले लामो
              समयदेखि यस क्षेत्रका बालबालिका तथा युवाहरूलाई
              शिक्षाको अवसर प्रदान गर्दै आएको छ।
            </p>
            <p>
              विद्यालयले ज्ञान, सीप, अनुशासन, नैतिकता र सामाजिक
              उत्तरदायित्वलाई शिक्षाको महत्वपूर्ण आधारका रूपमा
              आत्मसात् गर्दै आएको छ। विद्यार्थीको सर्वाङ्गीण विकास,
              सिर्जनशीलता, नेतृत्व क्षमता र व्यावहारिक सीप विकासमा
              विद्यालयले जोड दिँदै आएको छ।
            </p>
          </div>
        </div>
      </section>

      {/* History */}
      <section id="history" className="bg-blue-50 py-16 px-5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
            हाम्रो ऐतिहासिक पृष्ठभूमि
          </h2>
          <div className="text-gray-700 text-lg leading-9 text-justify space-y-5">
            <p>
              वि.सं. २०१२ मा स्थापना भएको श्री जनता माध्यमिक विद्यालय
              खुदुनाबारी क्षेत्रको शैक्षिक इतिहाससँग जोडिएको संस्था हो।
              यस विद्यालयले विभिन्न पुस्ताका विद्यार्थीहरूलाई शिक्षित,
              सचेत र जिम्मेवार नागरिकका रूपमा विकास गर्न योगदान
              पुर्‍याउँदै आएको छ।
            </p>
            <p>
              समयक्रमसँगै शैक्षिक आवश्यकता र विद्यार्थीको चाहनाअनुसार
              विद्यालयले आफ्नो शैक्षिक दायरा विस्तार गर्दै आएको छ।
              विद्यालयको विकास यात्रामा शिक्षक, अभिभावक, विद्यार्थी,
              पूर्वविद्यार्थी, विद्यालय व्यवस्थापन समिति तथा स्थानीय
              समुदायको योगदान महत्वपूर्ण रहँदै आएको छ।
            </p>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-16 px-5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-4">
            हाम्रा शैक्षिक तथा भौतिक सुविधाहरू
          </h2>
          <p className="text-gray-600 text-center mb-10">
            विद्यार्थीको सिकाइ र सर्वाङ्गीण विकासका लागि उपलब्ध सुविधाहरू
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((item) => (
              <div
                key={item.title}
                className="border border-blue-100 rounded-xl p-7 shadow-sm hover:shadow-lg transition"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section id="teachers" className="bg-blue-50 py-16 px-5">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-5">
            हाम्रा शिक्षकहरू
          </h2>
          <p className="text-gray-600 mb-9">
            विद्यार्थीको उज्ज्वल भविष्य निर्माणमा समर्पित हाम्रो शिक्षक परिवार।
          </p>

          <div className="max-w-4xl mx-auto">
            <Image
              src="/899737776_1614346887378726_4253599577611905804_n.jfif"
              alt="श्री जनता माध्यमिक विद्यालयका शिक्षकहरू"
              width={960}
              height={720}
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-10 px-5">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-xl font-bold mb-3">
            श्री जनता माध्यमिक विद्यालय
          </h2>
          <p>खुदुनाबारी, अर्जुनधारा–३, झापा, नेपाल</p>
          <p className="text-blue-200 mt-3">
            ज्ञान, सीप र संस्कारयुक्त शिक्षाको हाम्रो प्रतिबद्धता।
          </p>
          <div className="mt-6">
            <Link href="/login" className="text-yellow-300 hover:underline">
              विद्यालय पोर्टल लगइन
            </Link>
          </div>
          <p className="text-sm text-blue-300 mt-8">
            © {new Date().getFullYear()} श्री जनता माध्यमिक विद्यालय।
            सर्वाधिकार सुरक्षित।
          </p>
        </div>
      </footer>
    </main>
  );
}
