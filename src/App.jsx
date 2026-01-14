import React from "react";
import { CardCarousel } from "./components/CardCarousel";
import Carousel from "./components/Carousel";

const herosection = [
  { image: "/assets/img/group.png", title: "Slide 1", subtitle: "Subtitle 1" },
  { image: "/assets/img/group1.png", title: "Slide 2", subtitle: "Subtitle 2" },
  { image: "/assets/img/group2.png", title: "Slide 3", subtitle: "Subtitle 3" },
];



export default function App() {
  const committee = [
    { name: "श्री नामदेव कुकरेजा", role: "अध्यक्ष" },
    {
      name: "श्री मुरलीधर बालानी, गणेश खत्री, राजकुमार हरियानी,सतीश केसवानी",
      role: "उपाध्यक्ष",
    },
    { name: "श्री हरीश भाटिया", role: "सचिव" },
    { name: "श्री विष्णु कटारिया", role: "कोषाध्यक्ष" },
    { name: "श्री हेमंत अहूजा", role: "प्रचार मंत्री" },
    { name: "श्री धीरज कुंडल, हितेश कटारिया, राजू कुकरेजा, सतीश हरियानी", role: "सह सचिव" },
    { name: "श्री अर्जुंदास जोतवानी, श्रीचंद शादिजा, प्रकाश कुकरेजा, जय ककवानी, घनश्यामदास लुधियानी, श्रीचंद भाटिया", role: "संरक्षक मंडल" },
    { name: "श्री संदीपन आर्य, नानक राम चुंग", role: "संगठन मंत्री" },
    { name: "श्री विष्णु कटारिया", role: "कोषाध्यक्ष" },
    // { name: "श्री ________", role: "सदस्य" },
    // { name: "श्री ________", role: "सदस्य" },
  ];

  const updates = [
    {
      title: "वार्षिक साधारण सभा सांस्कृतिक कार्यक्रम",
      date: "11 जनवरी 2026",
      note: `हवन पूजन – सुबह 9:00 बजे,  सुखमनी साहिब का भोग – 10:30 बजे,  साधारण सभा — प्रतिभाशाली बच्चों का सम्मान 12 बजे  क्रिकेट टीम का स्वागत तंबोला और अन्य गेम्स कार्यक्रम के बाद हम सभी साथ भोजन करेंगे`,
    },
    // { title: "समाज सेवा अभियान", date: "फरवरी 2026", note: "रक्तदान/स्वास्थ्य शिविर" },
    // { title: "छात्रवृत्ति आवेदन", date: "मार्च 2026", note: "योग्यता एवं फॉर्म उपलब्ध" },
  ];

  const gallery = [
    {
      title: "कार्यक्रम फोटो 1",
      hint: "अपना फोटो लगाएँ",
      image: "/assets/gallery/group1.png",
    },
    {
      title: "कार्यक्रम फोटो 1",
      hint: "अपना फोटो लगाएँ",
      image: "/assets/gallery/group2.png",
    },
    {
      title: "कार्यक्रम फोटो 1",
      hint: "अपना फोटो लगाएँ",
      image: "/assets/gallery/g1.JPG",
    },
    {
      title: "कार्यक्रम फोटो 2",
      hint: "अपना फोटो लगाएँ",
      image: "/assets/gallery/g2.JPG",
    },
    {
      title: "कार्यक्रम फोटो 3",
      hint: "अपना फोटो लगाएँ",
      image: "/assets/gallery/g3.JPG",
    },
    {
      title: "कार्यक्रम फोटो 4",
      hint: "अपना फोटो लगाएँ",
      image: "/assets/gallery/g4.JPG",
    },
  ];

  return (
    <div style={styles.page}>
      {/* Top Bar */}
      <div style={styles.topbar}>
        <div style={styles.topbarInner}>
          <span>📞 +91-XXXXXXXXXX</span>
          <span style={{ opacity: 0.8 }}> | </span>
          <span>✉️ info@sakkharpanchayat.org</span>
          <span style={{ opacity: 0.8 }}> | </span>
          <span>📍सक्खर पैलेस 153, अमितेश नगर, इंदौर, मध्य प्रदेश</span>
        </div>
      </div>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brand}>
            <div style={styles.logo}>SP</div>
            <div>
              <div style={styles.brandTitle}>पूज्य श्री सक्खर सिंधी पंचायत इंदौर</div>
              <div style={styles.brandSub}>
                Indore • सामाजिक • सांस्कृतिक • सेवा
              </div>
            </div>
          </div>

          <nav style={styles.nav}>
            <a href="#about" style={styles.navLink}>
              परिचय
            </a>
            <a href="#updates" style={styles.navLink}>
              सूचनाएँ
            </a>
            <a href="#committee" style={styles.navLink}>
              समिति
            </a>
            <a href="#gallery" style={styles.navLink}>
              गैलरी
            </a>
            {/* <a href="#donate" style={styles.navLink}>
              सहयोग
            </a> */}
            <a href="#contact" style={styles.navCta}>
              संपर्क
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.heroLeft}>
            <div style={styles.badge}>🙏 समाज एकता • सेवा • संस्कार</div>
            <h1 style={styles.h1}>पूज्य श्री सक्खर सिंधी पंचायत, इंदौर</h1>
            <p style={styles.p}>
              हमारा उद्देश्य समाज में <b>एकता</b>, <b>सेवा</b>,{" "}
              <b>शिक्षा सहयोग</b> और <b>सांस्कृतिक मूल्यों</b> को बढ़ावा देना
              है। कार्यक्रम, सहायता और समुदाय अपडेट्स के लिए इस पेज को देखें।
            </p>

            {/* <div style={styles.heroBtns}>
              <a href="#donate" style={styles.primaryBtn}>
                सहयोग करें
              </a>
              <a href="#updates" style={styles.secondaryBtn}>
                सूचनाएँ देखें
              </a>
            </div> */}

            <div style={styles.statsRow}>
              <div style={styles.statCard}>
                <div style={styles.statNum}>25+</div>
                <div style={styles.statLabel}>वर्षों की परंपरा</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statNum}>100+</div>
                <div style={styles.statLabel}>कार्यक्रम/सेवा</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statNum}>5000+</div>
                <div style={styles.statLabel}>समुदाय सदस्य</div>
              </div>
            </div>
          </div>

          <div style={styles.heroRight}>
                  <img src="/assets/img/group.png" style={{width:"600x", height:"300px", borderRadius:"5px"}} />
                  {/* <div style={styles.heroImage}>
                  <Carousel slides={herosection} autoPlay interval={3000} />
              <div style={styles.heroImageText}>
                Replace with real image later
                <div style={{ fontSize: 18, fontWeight: 700 }}>
                  आपका बैनर / मंदिर / कार्यक्रम फोटो
                </div>
                <div style={{ opacity: 0.8, marginTop: 8 }}>
                  (यहाँ इमेज लगाने के लिए div को img से बदल दें)
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.h2}>परिचय</h2>
          <p style={styles.p}>
            पूज्य श्री सक्खर सिंधी पंचायत (इंदौर) समाज के हित में कार्य करने वाला एक
            मंच है। हम <b>सामाजिक एकता</b>, <b>सेवा कार्य</b>,{" "}
            <b>सांस्कृतिक आयोजन</b> और <b>जरूरतमंदों की सहायता</b> पर केंद्रित
            हैं।
          </p>

          <div style={styles.grid3}>
            <div style={styles.card}>
              <div style={styles.cardTitle}>🎯 उद्देश्य</div>
              <div style={styles.cardText}>
                समाज के कल्याण हेतु शिक्षा, स्वास्थ्य, सहायता और संस्कारों का
                विकास।
              </div>
            </div>
            <div style={styles.card}>
              <div style={styles.cardTitle}>🤝 गतिविधियाँ</div>
              <div style={styles.cardText}>
                स्नेह मिलन, रक्तदान शिविर, छात्रवृत्ति, धार्मिक/सांस्कृतिक
                कार्यक्रम।
              </div>
            </div>
            <div style={styles.card}>
              <div style={styles.cardTitle}>🛡️ पारदर्शिता</div>
              <div style={styles.cardText}>
                सहयोग/दान का रिकॉर्ड, समिति निर्णय और गतिविधियों की नियमित
                सूचना।
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Updates */}
      <section id="updates" style={styles.sectionAlt}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderRow}>
            <h2 style={styles.h2}>सूचनाएँ / Updates</h2>
            {/* <span style={styles.smallHint}>*यहाँ आप WhatsApp/नोटिस की जानकारी भी लिख सकते हैं</span> */}
          </div>
          <div style={styles.grid3}>
            {updates.map((u, idx) => (
              <div key={idx} style={styles.card}>
                <div style={styles.cardTitle}>{u.title}</div>
                <div style={styles.chip}>{u.date}</div>
                <div style={styles.cardText}>&nbsp;{u.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committee */}
      <section id="committee" style={styles.section}>
        <div style={styles.container}>
          {/* <h2 style={styles.h2}> समिति</h2> */}
          <h2 style={styles.h2}>पदाधिकारीगण</h2>
          {/* <p style={styles.p}>
            नीचे समिति के नाम/पद लिखें। (आप बाद में डायनेमिक भी कर सकते हैं, अभी यह स्टैटिक है)
          </p> */}

          <div style={styles.grid3}>
            {committee.map((m, idx) => (
              <div key={idx} style={styles.personCard}>
                {/* <div style={styles.avatar}>{m.name.trim().slice(0, 1) || "S"}</div> */}
                <div>
                  <div style={styles.personName}>{m.name}</div>
                  <div style={styles.personRole}>{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "15px" }}>
          <div style={styles.container}>
            {/* <h2 style={styles.h2}> समिति</h2> */}
            <h2 style={styles.h2}>कार्यकारिणी</h2>
            {/* <p style={styles.p}>
            नीचे समिति के नाम/पद लिखें। (आप बाद में डायनेमिक भी कर सकते हैं, अभी यह स्टैटिक है)
          </p> */}

            <div>
              {/* {committee.map((m, idx) => ( */}
              <div style={styles.personCard}>
                {/* <div style={styles.avatar}>{m.name.trim().slice(0, 1) || "S"}</div> */}
                <div>
                  <div style={styles.personName}>
                    प्रकाश तोलाराम कुकरेजा , मनीष केसवानी , शंकरलाल गजवानी ,
                    सुरेश सोनेजा , हेमंत खत्री, गोवद छाबड़ा , महेश बालानी , रमेश
                    छाबड़ा , सतीश हीरानंदानी , नतद्र कुकरेजा , प्रदप गुरनानी ,
                    नवीन कुकरेजा (6 बंगलो) ,लक्की थावरानी, श्यामलाल मक्कर , धर्मपाल
                    गंगवानी, मनीष सचदेव, अनल कुंदनानी, रोहत राजपाल, करण हरयानी,
                    दीपक खत्री, मनोहर बतरेजा, विकाश कुकरेजा पिंटू, रमेश खत्री, मुकेश
                    पंजवानी, मुकेश धनराज वाधवानी, घनश्याम वाधवा, अमित कुकरेजा, ओम
                    चमनानी
                  </div>
                  {/* <div style={styles.personRole}>{m.role}</div> */}
                </div>
              </div>
              {/* ))} */}
            </div>
          </div>
        </div>
         <div style={{ marginTop: "15px" }}>
          <div style={styles.container}>
            {/* <h2 style={styles.h2}> समिति</h2> */}
            <h2 style={styles.h2}>महिला विंग</h2>
            {/* <p style={styles.p}>
            नीचे समिति के नाम/पद लिखें। (आप बाद में डायनेमिक भी कर सकते हैं, अभी यह स्टैटिक है)
          </p> */}

            <div>
              {/* {committee.map((m, idx) => ( */}
              <div style={styles.personCard}>
                {/* <div style={styles.avatar}>{m.name.trim().slice(0, 1) || "S"}</div> */}
                <div>
                  <div style={styles.personName}>
                  जयश्री विरानी, शांता कुकरेजा, धनवंती कुकरेजा, भावना भाटिया, निलिमा कुकरेजा, नेहा हरियानी, सपना हरियानी, रेणू जयसिंघानी, कीर्तिआर्य, रेखा आर्य, कविता जोतवानी, लता कुन्डल, वर्षा गजवानी, सपना गंगवानी, सुमन गंगवानी, मंजू कटारिया
                  </div>
                  {/* <div style={styles.personRole}>{m.role}</div> */}
                </div>
              </div>
              {/* ))} */}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.h2}>गैलरी</h2>
          {/* <div style={styles.galleryGrid}>
            {gallery.map((g, idx) => (
              <div key={idx} style={styles.galleryTile}>
                <div style={styles.galleryInner}>
                   <img src={g.img}  alt="logo_img" />
                   <div style={{ fontWeight: 700 }}>{g.title}</div>
                  <div style={{ opacity: 0.75, marginTop: 6 }}>{g.hint}</div>
                </div>
              </div>
            ))}
          </div> */}
          {/* <CardCarousel>
            {gallery.map((item) => {
              return(
            <div
              style={{
                padding: 16,
                border: "1px solid #e5e7eb",
                borderRadius: 12,
              }}
            >
              <img src={item.img} style={{borderRadius:"5px"}} />
            </div>
              )
            })
            }
          </CardCarousel> */}
           <Carousel slides={gallery} autoPlay interval={3000} />
        </div>
      </section>

      {/* Donate */}
      {/* <section id="donate" style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.h2}>सहयोग / Donate</h2>
          <p style={styles.p}>
            समाज सेवा हेतु आप सहयोग कर सकते हैं। नीचे बैंक/UPI की जानकारी स्टैटिक रखिए।
          </p>

          <div style={styles.grid2}>
            <div style={styles.card}>
              <div style={styles.cardTitle}>UPI</div>
              <div style={styles.cardText}>
                UPI ID: <b>sakkharpanchayat@upi</b>
                <br />
                नाम: <b>पूज्य श्री सक्खर पंचायत</b>
              </div>
              <div style={{ marginTop: 12, opacity: 0.75 }}>
                *यहाँ QR इमेज भी लगा सकते हैं
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.cardTitle}>Bank Details</div>
              <div style={styles.cardText}>
                Account Name: <b>__________</b>
                <br />
                A/C No: <b>XXXXXXXXXXXX</b>
                <br />
                IFSC: <b>XXXX0000XXX</b>
                <br />
                Bank: <b>__________</b>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Contact */}
      <section id="contact" style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.h2}>संपर्क</h2>
          <div style={styles.grid2}>
            <div style={styles.card}>
              <div style={styles.cardTitle}>पता</div>
              <div style={styles.cardText}>
                सक्खर पैलेस 153, अमितेश नगर,
                <br />
                इंदौर, मध्य प्रदेश
              </div>
              {/* <div style={{ marginTop: 12 }}>
                <div><b>Phone:</b> +91-XXXXXXXXXX</div>
                <div><b>Email:</b> info@sakkharpanchayat.org</div>
              </div> */}
            </div>

            {/* <div style={styles.card}>
              <div style={styles.cardTitle}>Message</div>
              <div style={styles.cardText}>
                यह एक स्टैटिक साइट है, इसलिए फॉर्म सबमिट नहीं होगा। अगर आप चाहें तो मैं
                इसे EmailJS / backend API से भी जोड़ दूँ।
              </div>
              <div style={styles.fakeForm}>
                <input style={styles.input} placeholder="आपका नाम" />
                <input style={styles.input} placeholder="मोबाइल नंबर" />
                <textarea style={styles.textarea} placeholder="आपका संदेश" />
                <button style={styles.primaryBtn} onClick={() => alert("Static demo: form not connected")}>
                  भेजें
                </button>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={{ fontWeight: 700 }}>
            © {new Date().getFullYear()} पूज्य श्री सक्खर पंचायत, इंदौर
          </div>
          {/* <div style={{ opacity: 0.8 }}>Designed in React • Static Single Page</div> */}
        </div>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    fontFamily:
      'system-ui, -apple-system, Segoe UI, Roboto, "Noto Sans Devanagari", "Noto Sans", Arial, sans-serif',
    color: "#111827",
    // background: "#ffffff",
    background: "rgb(245 233 233 / 32%)",
    lineHeight: 1.5,
  },
  topbar: {
    background: "#0f172a",
    color: "#e5e7eb",
    fontSize: 14,
  },
  topbarInner: {
    maxWidth: "100%",
    margin: "0 auto",
    padding: "10px 16px",
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    // background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid #e5e7eb",
    background: "#07c6e59c",
  },
  headerInner: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap",
  },
  brand: { display: "flex", alignItems: "center", gap: 12 },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 12,
    background: "#111827",
    color: "white",
    display: "grid",
    placeItems: "center",
    fontWeight: 800,
    letterSpacing: 1,
  },
  brandTitle: { fontSize: 18, fontWeight: 800 },
  brandSub: { fontSize: 13, opacity: 0.75 },
  nav: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" },
  navLink: {
    color: "#111827",
    textDecoration: "none",
    fontSize: 14,
    opacity: 0.85,
  },
  navCta: {
    color: "white",
    background: "#111827",
    padding: "10px 14px",
    borderRadius: 12,
    textDecoration: "none",
    fontSize: 14,
    fontWeight: 700,
  },

  hero: {
    background:
      "linear-gradient(180deg, rgba(15,23,42,0.06), rgba(15,23,42,0.00))",
    borderBottom: "1px solid #e5e7eb",
  },
  heroInner: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "44px 16px",
    display: "grid",
    gridTemplateColumns: "1.25fr 1fr",
    gap: 22,
    alignItems: "center",
  },
  heroLeft: {},
  heroRight: {},
  badge: {
    display: "inline-block",
    background: "#111827",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 0.2,
    marginBottom: 14,
  },
  h1: { fontSize: 38, margin: "0 0 10px 0", lineHeight: 1.15 },
  h2: { fontSize: 28, margin: "0 0 10px 0" },
  p: { fontSize: 16, margin: "0 0 14px 0", opacity: 0.9 },
  heroBtns: { display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 },
  primaryBtn: {
    border: "none",
    background: "#111827",
    color: "white",
    padding: "12px 16px",
    borderRadius: 14,
    fontWeight: 800,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
  },
  secondaryBtn: {
    background: "white",
    color: "#111827",
    padding: "12px 16px",
    borderRadius: 14,
    fontWeight: 800,
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
    border: "1px solid #e5e7eb",
  },
  statsRow: {
    marginTop: 20,
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 12,
  },
  statCard: {
    background: "white",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    padding: 14,
  },
  statNum: { fontSize: 20, fontWeight: 900 },
  statLabel: { fontSize: 13, opacity: 0.75 },

  heroImage: {
    borderRadius: 22,
    border: "1px solid #e5e7eb",
    background:
      "linear-gradient(135deg, rgba(17,24,39,0.08), rgba(17,24,39,0.02))",
    minHeight: 320,
    display: "grid",
    placeItems: "center",
    padding: 18,
  },
  heroImageText: {
    textAlign: "center",
    maxWidth: 320,
  },

  section: { padding: "48px 0" },
  sectionAlt: {
    padding: "48px 0",
    background: "#f9fafb",
    borderTop: "1px solid #e5e7eb",
    borderBottom: "1px solid #e5e7eb",
  },
  container: { maxWidth: 1100, margin: "0 auto", padding: "0 16px" },
  sectionHeaderRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 12,
    flexWrap: "wrap",
  },
  smallHint: { fontSize: 13, opacity: 0.7 },

  grid3: {
    marginTop: 14,
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 14,
  },
  grid2: {
    marginTop: 14,
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 14,
  },
  card: {
    background: "white",
    border: "1px solid #e5e7eb",
    borderRadius: 18,
    padding: 18,
  },
  cardTitle: { fontSize: 16, fontWeight: 900, marginBottom: 8 },
  cardText: { opacity: 0.9 },
  chip: {
    display: "inline-block",
    fontSize: 12,
    padding: "6px 10px",
    borderRadius: 999,
    background: "#111827",
    color: "white",
    fontWeight: 800,
    marginBottom: 10,
  },

  personCard: {
    background: "white",
    border: "1px solid #e5e7eb",
    borderRadius: 18,
    padding: 16,
    display: "flex",
    gap: 12,
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 16,
    background: "#111827",
    color: "white",
    display: "grid",
    placeItems: "center",
    fontWeight: 900,
    fontSize: 16,
  },
  personName: { fontWeight: 900 },
  personRole: { opacity: 0.75, fontSize: 13 },

  galleryGrid: {
    marginTop: 14,
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: 12,
  },
  galleryTile: {
    borderRadius: 18,
    border: "1px solid #e5e7eb",
    background: "white",
    minHeight: 140,
    overflow: "hidden",
  },
  galleryInner: {
    height: "100%",
    display: "grid",
    placeItems: "center",
    textAlign: "center",
    padding: 16,
    background:
      "linear-gradient(135deg, rgba(17,24,39,0.08), rgba(17,24,39,0.02))",
  },

  fakeForm: { display: "grid", gap: 10, marginTop: 12 },
  input: {
    padding: "12px 12px",
    borderRadius: 14,
    border: "1px solid #e5e7eb",
    outline: "none",
  },
  textarea: {
    padding: "12px 12px",
    borderRadius: 14,
    border: "1px solid #e5e7eb",
    minHeight: 90,
    outline: "none",
    resize: "vertical",
  },

  footer: {
    background: "#0f172a",
    color: "#e5e7eb",
    padding: "22px 0",
  },
  footerInner: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "0 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    flexWrap: "wrap",
  },
};
