
const photos = [
  "500359534_1164848165661936_658575131856201415_n.jpg",
  "504931301_1163872999092786_5620053379623588830_n.jpg",
  "559373641_1263059715840780_3748133943284482144_n.jpg",
  "577863462_1293261549487263_2111523763985881419_n.jpg",
  "587995919_1306348621511889_4234175160807595174_n.jpg",
  "594065870_1315684647244953_2942400281493887684_n.jpg",
  "595465366_1315682380578513_4521536068886580976_n.jpg",
  "615084859_1344038767742874_442454637981646366_n.jpg",
  "615570099_1344036481076436_4877719100399246482_n.jpg",
  "615582361_1344037007743050_5396507717928602318_n.jpg",
  "626920544_1363831699096914_8534227005521155908_n.jpg",
  "668719923_1416383783841705_5260505885122193786_n.jpg",
  "672216340_1422247076588709_1337619271413435593_n.jpg",
];

const facilities = [
  {
    icon: "📚",
    title: "पुस्तकालय",
    description: "अध्ययन, पठनपाठन तथा ज्ञान अभिवृद्धिका लागि पुस्तकालय।",
  },
  {
    icon: "⚽",
    title: "खेलमैदान",
    description: "खेलकुद, शारीरिक विकास र प्रतिभा प्रस्फुटनका लागि खेलमैदान।",
  },
  {
    icon: "🔬",
    title: "विज्ञान प्रयोगशाला",
    description: "प्रयोगात्मक सिकाइ र वैज्ञानिक सोच विकासका लागि प्रयोगशाला।",
  },
  {
    icon: "💻",
    title: "कम्प्युटर प्रयोगशाला",
    description: "सूचना प्रविधि तथा कम्प्युटरसम्बन्धी व्यावहारिक ज्ञान।",
  },
  {
    icon: "💧",
    title: "खानेपानी सुविधा",
    description: "विद्यार्थी तथा विद्यालय परिवारका लागि खानेपानी सुविधा।",
  },
  {
    icon: "🎓",
    title: "छात्रवृत्ति कार्यक्रम",
    description: "विद्यार्थीलाई अध्ययनमा प्रोत्साहन तथा सहयोग गर्ने कार्यक्रम।",
  },
];

export default function Home() {
  return (
    <main>
      {/* TOP INFORMATION BAR */}
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>श्री जनता माध्यमिक विद्यालय</span>
          <span>खुदुनाबारी, अर्जुनधारा–३, झापा</span>
        </div>
      </div>

      {/* NAVIGATION */}
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home">
            <img
              src="/472311420_1044016231078464_8829769530092664857_n.jpg"
              alt="विद्यालयको लोगो"
            />
            <span>
              <strong>श्री जनता माध्यमिक विद्यालय</strong>
              <small>खुदुनाबारी, झापा</small>
            </span>
          </a>

          <nav className="main-nav">
            <a href="#home">गृहपृष्ठ</a>
            <a href="#about">हाम्रो विद्यालय</a>
            <a href="#facilities">सुविधाहरू</a>
            <a href="#gallery">तस्बिरहरू</a>
            <a href="#contact">सम्पर्क</a>
            <a href="/login" className="login-nav">
              अभिभावक लगइन ↗
            </a>
          </nav>

          <a className="nav-cta" href="#contact">
            सम्पर्क गर्नुहोस् ↗
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-image">
          <img
            src="/899737776_1614346887378726_4253599577611905804_n.jfif"
            alt="विद्यालयका शिक्षकहरूको सामूहिक तस्बिर"
          />
        </div>

        <div className="hero-overlay" />

        <div className="container hero-content">
          <span className="eyebrow">
            ज्ञान • अनुशासन • उज्ज्वल भविष्य
          </span>

          <h1>
            शिक्षाको उज्यालोबाट
            <br />
            <span>भविष्य निर्माण</span>
          </h1>

          <p>
            सिकाइ, सिर्जनशीलता र सकारात्मक सोचको विकास गर्दै
            सक्षम, जिम्मेवार र आत्मविश्वासी नागरिक निर्माण गर्ने हाम्रो
            शैक्षिक यात्रा।
          </p>

          <div className="hero-actions">
            <a className="btn-primary" href="#about">
              हाम्रो विद्यालय जान्नुहोस् ↗
            </a>
            <a className="btn-outline" href="#gallery">
              तस्बिरहरू हेर्नुहोस्
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SHREE JANATA SECONDARY SCHOOL</span>
          <span>खुदुनाबारी, अर्जुनधारा–३, झापा</span>
        </div>
      </section>

      {/* ABOUT SCHOOL */}
      <section className="welcome-section section-pad" id="about">
        <div className="container welcome-grid">
          <div className="section-heading">
            <span className="section-kicker">हाम्रो परिचय</span>
            <h2>
              शिक्षा, संस्कार र <span>सम्भावनाको केन्द्र</span>
            </h2>
            <div className="heading-line" />
          </div>

          <div className="welcome-copy">
            <p>
              श्री जनता माध्यमिक विद्यालय, खुदुनाबारी, अर्जुनधारा–३,
              झापा यस क्षेत्रको शैक्षिक विकासमा महत्वपूर्ण योगदान
              पुर्‍याउँदै आएको एक सामुदायिक शैक्षिक संस्था हो।
            </p>

            <p>
              विद्यालयले विद्यार्थीहरूमा ज्ञान, सीप, अनुशासन,
              सिर्जनशीलता र सामाजिक जिम्मेवारीको भावना विकास गर्ने
              उद्देश्यका साथ आफ्नो शैक्षिक यात्रा अघि बढाउँदै आएको छ।
            </p>

            <a className="text-link" href="#facilities">
              हाम्रा सुविधाहरू हेर्नुहोस् ↗
            </a>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="facilities-section section-pad" id="facilities">
        <div className="container">
          <div className="center-heading">
            <span className="section-kicker">हाम्रा सुविधाहरू</span>

            <h2>
              सिकाइलाई सहज बनाउने <span>सुविधाहरू</span>
            </h2>

            <p>
              विद्यार्थीको सिकाइ, विकास र प्रतिभा प्रस्फुटनका लागि
              उपलब्ध सुविधाहरू।
            </p>
          </div>

          <div className="facility-grid">
            {facilities.map((item) => (
              <article className="facility-card" key={item.title}>
                <div className="facility-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="card-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ORIGINAL SCHOOL PHOTO GALLERY */}
      <section className="gallery-section section-pad" id="gallery">
        <div className="container">
          <div className="gallery-heading">
            <div className="section-heading">
              <span className="section-kicker">
                विद्यालयका झलकहरू
              </span>
              <h2>
                हाम्रा <span>गतिविधिहरू</span>
              </h2>
            </div>

            <p>
              विद्यालयका वास्तविक तस्बिरहरू र सम्झनाका झलकहरू।
            </p>
          </div>

          <div className="photo-grid">
            {photos.map((photo, index) => (
              <div
                className={`photo-item photo-${index + 1}`}
                key={photo}
              >
                <img
                  src={`/${photo}`}
                  alt={`विद्यालयका गतिविधिहरूको तस्बिर ${index + 1}`}
                  loading="lazy"
                />

                <div className="photo-caption">
                  <span>विद्यालयका झलकहरू</span>
                  <span>०{index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOOL HISTORY */}
      <section className="history-section">
        <div className="container history-grid">
          <div>
            <span className="section-kicker">हाम्रो यात्रा</span>
            <h2>समुदायसँगै अघि बढ्दै</h2>
          </div>

          <div>
            <p>
              विद्यालयको विकास यात्रामा शिक्षक, अभिभावक, विद्यार्थी,
              पूर्वविद्यार्थी, विद्यालय व्यवस्थापन समिति तथा स्थानीय
              समुदायको योगदान महत्वपूर्ण रहँदै आएको छ।
            </p>

            <p>
              सबैको सहकार्य र सहभागिताबाट गुणस्तरीय शिक्षाको लक्ष्यतर्फ
              हाम्रो यात्रा निरन्तर अघि बढिरहेको छ।
            </p>
          </div>
        </div>
      </section>

      {/* PARENT PORTAL PROMOTION */}
      <section className="child-portal-section" id="child-portal">
        <div className="container">
          <div className="child-portal-card">
            <div className="child-portal-content">
              <span className="section-kicker">
                अभिभावक सेवा
              </span>

              <h2>
                आफ्नो बच्चाबारे <span>जान्नुहोस्</span>
              </h2>

              <p>
                आफ्नो बच्चाको शैक्षिक प्रगति, हाजिरी, गृहकार्य,
                परीक्षाको नतिजा तथा विद्यालयका गतिविधिबारे
                जानकारी प्राप्त गर्नुहोस्।
              </p>

              <a href="/login" className="child-portal-button">
                आफ्नो बच्चाको विवरण हेर्नुहोस्
                <span>↗</span>
              </a>

              <small>
                अभिभावकका लागि सुरक्षित अनलाइन सेवा
              </small>
            </div>

            <div className="child-portal-visual">
              <div className="portal-icon">🎓</div>

              <div className="portal-mini-card">
                <span>अभिभावक पोर्टल</span>

                <strong>मेरो बच्चा, मेरो जानकारी</strong>

                <div className="portal-mini-line" />
                <div className="portal-mini-line short" />

                <div className="portal-mini-footer">
                  <span>📚 अध्ययन</span>
                  <span>✓ प्रगति</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section section-pad" id="contact">
        <div className="container contact-card">
          <div>
            <span className="section-kicker">हामीसँग जोडिनुहोस्</span>

            <h2>विद्यालयबारे थप जानकारी चाहिन्छ?</h2>

            <p>
              हामीसँग सम्पर्क गर्नुहोस् वा विद्यालयमा प्रत्यक्ष भ्रमण गर्नुहोस्।
            </p>
          </div>

          <div className="contact-address">
            <strong>श्री जनता माध्यमिक विद्यालय</strong>
            <span>खुदुनाबारी, अर्जुनधारा–३, झापा, नेपाल</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img
              src="/472311420_1044016231078464_8829769530092664857_n.jpg"
              alt="विद्यालयको लोगो"
            />

            <div>
              <strong>श्री जनता माध्यमिक विद्यालय</strong>
              <span>खुदुनाबारी, झापा</span>
            </div>
          </div>

          <p>
            © {new Date().getFullYear()} श्री जनता माध्यमिक विद्यालय।
            सर्वाधिकार सुरक्षित।
          </p>

          <a href="#home">माथि जानुहोस् ↑</a>
        </div>
      </footer>
    </main>
  );
}
