

// function About() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #fffaf0 0%, #fff0e6 50%, #ffe4d9 100%)",
//         padding: "80px 20px 100px",
//         fontFamily: "'Segoe UI', system-ui, sans-serif",
//         color: "#2d1a0d",
//       }}
//     >
//       <div className="container" style={{ maxWidth: "1200px", margin: "0 auto" }}>
//         {/* Header with Logo instead of Om */}
//         <div style={{ textAlign: "center", marginBottom: "70px" }}>
//           <img
//             src="/Image/t11.jpeg"
//             alt="Keshavopadesh Trust Logo"
//             style={{
//               height: "180px",                    // Bigger than before for impact
//               width: "auto",
//               maxWidth: "280px",
//               objectFit: "contain",
//               marginBottom: "25px",
//               borderRadius: "50%",                // Circular logo look (optional, remove if not wanted)
//               boxShadow: "0 0 40px rgba(249,115,22,0.5)",
//               animation: "pulseGlow 4s infinite alternate",
//               border: "4px solid #f97316",        // Saffron border for premium touch
//               background: "white",
//               padding: "8px",
//             }}
//           />
//           <h1
//             style={{
//               fontSize: "clamp(48px, 7vw, 72px)",
//               fontWeight: "900",
//               background: "linear-gradient(90deg, #f97316, #ea580c, #c2410c, #b45309)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               marginBottom: "15px",
//               letterSpacing: "2px",
//             }}
//           >
//             केशवोपदेश ट्रस्ट
//           </h1>
//           <h2
//             style={{
//               fontSize: "clamp(26px, 4.5vw, 40px)",
//               color: "#b45309",
//               fontWeight: "700",
//               marginBottom: "20px",
//             }}
//           >
//             KESHAVOPADESH TRUST
//           </h2>
//           <p
//             style={{
//               fontSize: "22px",
//               fontStyle: "italic",
//               color: "#555",
//               maxWidth: "800px",
//               margin: "0 auto",
//               lineHeight: "1.6",
//             }}
//           >
//             सेवा ही सच्चा धर्म है • Service is the True Religion 🌸
//           </p>
//         </div>

//         {/* Trust History Section */}
//         <div
//           style={{
//             background: "rgba(255,255,255,0.85)",
//             backdropFilter: "blur(12px)",
//             borderRadius: "24px",
//             padding: "45px",
//             marginBottom: "60px",
//             boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
//             border: "1px solid rgba(249,115,22,0.25)",
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "34px",
//               color: "#c2410c",
//               marginBottom: "30px",
//               textAlign: "center",
//               borderBottom: "3px solid #f97316",
//               paddingBottom: "15px",
//             }}
//           >
//             🕉️ Trust History / ट्रस्ट इतिहास
//           </h2>
//           <p style={{ fontSize: "18px", lineHeight: "1.9", color: "#333", marginBottom: "30px" }}>
//             केशवोपदेश ट्रस्ट की स्थापना श्रीहरि केशव के पावन उपदेशों से प्रेरित होकर हुई। हमारा उद्देश्य आध्यात्मिक जागृति फैलाना, निःस्वार्थ समाज सेवा करना और सनातन संस्कृति को जीवंत रखना है।
//             <br /><br />
//             Keshavopadesh Trust was founded under the divine inspiration of Lord Keshav's teachings. Our aim is to awaken spirituality, serve society selflessly, and preserve eternal Sanatan values.
//           </p>

//           {/* Serene Temple Image */}
//           <div style={{ textAlign: "center", margin: "35px 0" }}>
//             <img
//               src="https://www.poojn.in/wp-content/uploads/2025/02/Sri-Hemavathi-Siddheswara-Swamy-Temple-A-Divine-Exploration-Guide.jpeg.jpg"
//               alt="Serene Hindu Temple at Sunset"
//               style={{
//                 maxWidth: "100%",
//                 borderRadius: "20px",
//                 boxShadow: "0 10px 35px rgba(249,115,22,0.3)",
//                 transition: "transform 0.4s ease",
//               }}
//               onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
//               onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
//             />
//             <p style={{ fontSize: "15px", color: "#666", marginTop: "12px", fontStyle: "italic" }}>
//               दिव्य मंदिर का शांत दृश्य • Serene Divine Temple View
//             </p>
//           </div>
//         </div>

//         {/* Founder Message */}
//         <div
//           style={{
//             background: "linear-gradient(135deg, #fff7ed, #ffeedb)",
//             borderRadius: "24px",
//             padding: "45px",
//             marginBottom: "60px",
//             boxShadow: "0 12px 40px rgba(249,115,22,0.2)",
//             border: "1px dashed #f97316",
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "34px",
//               color: "#ea580c",
//               marginBottom: "30px",
//               textAlign: "center",
//             }}
//           >
//             🙏 संस्थापक संदेश / Founder Message
//           </h2>
//           <p
//             style={{
//               fontSize: "20px",
//               lineHeight: "1.9",
//               fontStyle: "italic",
//               color: "#2c2c2c",
//               textAlign: "center",
//               maxWidth: "900px",
//               margin: "0 auto",
//             }}
//           >
//             “सच्चा धर्म किताबों या मंदिरों में नहीं, बल्कि हर प्राणी के प्रति करुणा, सेवा और सदाचार में बसता है। हमारा संकल्प है हर हृदय में केशव की ज्योति प्रज्वलित करना और समाज को प्रेम से बाँधना।”
//             <br /><br />
//             “True religion is not confined to scriptures or temples — it lives in compassion, service, and righteous living. We are committed to awakening the divine light in every heart and uniting society through selfless love.”
//           </p>
//         </div>

//         {/* Vision & Mission */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
//             gap: "35px",
//             marginBottom: "60px",
//           }}
//         >
//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "35px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderTop: "4px solid #f97316",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#f97316", marginBottom: "25px", textAlign: "center" }}>
//               🎯 Vision / दृष्टिकोण
//             </h2>
//             <p style={{ fontSize: "18px", lineHeight: "1.8", textAlign: "center" }}>
//               एक ऐसा समाज रचना जो नैतिकता, आध्यात्मिकता और सामाजिक उत्तरदायित्व से परिपूर्ण हो — सनातन मूल्यों पर आधारित।
//               <br /><br />
//               To create a society strong in morality, awakened in spirituality, and responsible socially — firmly rooted in Sanatan values.
//             </p>
//           </div>

//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "35px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderTop: "4px solid #ea580c",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px", textAlign: "center" }}>
//               🎯 Mission / संकल्प
//             </h2>
//             <ul style={{ listStyle: "none", padding: 0, fontSize: "17px", lineHeight: "2.1" }}>
//               <li>→ सनातन धर्म का संरक्षण एवं प्रसार</li>
//               <li>→ धार्मिक अनुष्ठान, कथा-कीर्तन, सामूहिक भंडारा</li>
//               <li>→ समाज सेवा — शिक्षा, चिकित्सा, आपदा राहत</li>
//               <li>→ युवा पीढ़ी में संस्कार एवं आध्यात्मिक विकास</li>
//               <li>→ करुणा, सद्भाव और एकता का प्रसार</li>
//             </ul>
//           </div>
//         </div>

//         {/* Seva Image */}
//         <div style={{ textAlign: "center", margin: "50px 0" }}>
//           <img
//             src="https://guptvrindavandham.org/media/landingpage/Annadaan_5.jpg"
//             alt="Community Seva and Bhandara"
//             style={{
//               maxWidth: "100%",
//               borderRadius: "20px",
//               boxShadow: "0 10px 35px rgba(0,0,0,0.2)",
//               transition: "transform 0.4s ease",
//             }}
//             onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
//             onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
//           />
//           <p style={{ fontSize: "16px", color: "#666", marginTop: "15px", fontStyle: "italic" }}>
//             निःस्वार्थ सेवा का दृश्य • Glimpse of Selfless Seva & Community Service
//           </p>
//         </div>

//         {/* Core Values */}
//         <div
//           style={{
//             background: "rgba(255,245,235,0.95)",
//             borderRadius: "24px",
//             padding: "45px",
//             marginBottom: "60px",
//             textAlign: "center",
//           }}
//         >
//           <h2 style={{ fontSize: "34px", color: "#c2410c", marginBottom: "35px" }}>
//             🕉️ Core Dharmik Values / मूल सनातन मूल्य
//           </h2>
//           <div
//             style={{
//               display: "flex",
//               flexWrap: "wrap",
//               gap: "25px",
//               justifyContent: "center",
//             }}
//           >
//             {["सत्य / Truth", "अहिंसा / Non-Violence", "सेवा / Service", "करुणा / Compassion", "अनुशासन / Discipline", "निःस्वार्थता / Selflessness"].map(
//               (value, i) => (
//                 <div
//                   key={i}
//                   style={{
//                     background: "white",
//                     border: "3px solid #f97316",
//                     borderRadius: "16px",
//                     padding: "25px 35px",
//                     minWidth: "200px",
//                     fontSize: "19px",
//                     fontWeight: "700",
//                     color: "#333",
//                     boxShadow: "0 6px 20px rgba(249,115,22,0.2)",
//                     transition: "transform 0.3s ease",
//                   }}
//                   onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
//                   onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
//                 >
//                   {value}
//                 </div>
//               )
//             )}
//           </div>
//         </div>

//         {/* Registration & Timeline */}
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "40px" }}>
//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "40px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderLeft: "5px solid #f97316",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px" }}>
//               📜 Registration Details / पंजीकरण विवरण
//             </h2>
//             <p style={{ fontSize: "17px", lineHeight: "1.9" }}>
//               • Registered Public Charitable Trust<br />
//               • 80G Tax Exemption Approved (Donations Tax-Deductible)<br />
//               • 12A Registered • PAN & Other Compliances<br />
//               • Fully Transparent & Accountable Seva Operations
//             </p>
//           </div>

//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "40px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderLeft: "5px solid #c2410c",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px" }}>
//               📅 Journey Timeline / यात्रा का समयक्रम
//             </h2>
//             <ul style={{ listStyle: "none", padding: 0, fontSize: "17px", lineHeight: "2.3" }}>
//               <li><strong>2020</strong> — ट्रस्ट की स्थापना / Trust Founded</li>
//               <li><strong>2021–2022</strong> — प्रथम भंडारा एवं सत्संग / First Bhandara & Satsang</li>
//               <li><strong>2023</strong> — युवा संस्कार शिविर आरंभ / Youth Sanskar Camps Launched</li>
//               <li><strong>2024</strong> — चिकित्सा शिविर, शिक्षा सहायता / Medical Camps & Education Support</li>
//               <li><strong>2025+</strong> — डिजिटल जागृति एवं वैश्विक प्रसार / Digital Outreach & Global Expansion</li>
//             </ul>
//           </div>
//         </div>

//         {/* Closing Divine Note */}
//         <div
//           style={{
//             textAlign: "center",
//             marginTop: "90px",
//             padding: "50px 30px",
//             fontStyle: "italic",
//             color: "#444",
//             fontSize: "21px",
//             borderTop: "3px solid #f97316",
//             borderBottom: "3px solid #f97316",
//             maxWidth: "900px",
//             marginLeft: "auto",
//             marginRight: "auto",
//           }}
//         >
//           <p>“जब सेवा भाव से हो, तो हर कार्य पूजा बन जाता है। हर हाथ जो सेवा में उठे, वही श्रीहरि का हाथ है।”</p>
//           <p style={{ marginTop: "20px", color: "#c2410c", fontWeight: "600" }}>
//             “When performed with the spirit of service, every action becomes worship. Every hand raised in seva is the hand of Shri Hari.”
//           </p>
//           <div style={{ fontSize: "42px", marginTop: "30px", opacity: 0.9 }}>
//             🌺 🙏 🪔 🌸
//           </div>
//         </div>
//       </div>

//       {/* Pulse Animation for Logo */}
//       <style jsx global>{`
//         @keyframes pulseGlow {
//           from { box-shadow: 0 0 25px rgba(249,115,22,0.5); }
//           to   { box-shadow: 0 0 50px rgba(249,115,22,0.8); }
//         }
//       `}</style>
//     </div>
//   );
// }

// export default About;


// function About() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #fffaf0 0%, #fff0e6 50%, #ffe4d9 100%)",
//         padding: "80px 20px 100px",
//         fontFamily: "'Segoe UI', system-ui, sans-serif",
//         color: "#2d1a0d",
//       }}
//     >
//       <div className="container" style={{ maxWidth: "1200px", margin: "0 auto" }}>
//         {/* Header with Logo instead of Om */}
//         <div style={{ textAlign: "center", marginBottom: "70px" }}>
//           <img
//             src="/Image/t11.jpeg"
//             alt="Keshavopadesh Trust Logo"
//             style={{
//               height: "180px", // Bigger than before for impact
//               width: "auto",
//               maxWidth: "280px",
//               objectFit: "contain",
//               marginBottom: "25px",
//               borderRadius: "50%", // Circular logo look (optional, remove if not wanted)
//               boxShadow: "0 0 40px rgba(249,115,22,0.5)",
//               animation: "pulseGlow 4s infinite alternate",
//               border: "4px solid #f97316", // Saffron border for premium touch
//               background: "white",
//               padding: "8px",
//             }}
//           />
//           <h1
//             style={{
//               fontSize: "clamp(48px, 7vw, 72px)",
//               fontWeight: "900",
//               background: "linear-gradient(90deg, #f97316, #ea580c, #c2410c, #b45309)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               marginBottom: "15px",
//               letterSpacing: "2px",
//             }}
//           >
//             केशवोपदेश ट्रस्ट
//           </h1>
//           <h2
//             style={{
//               fontSize: "clamp(26px, 4.5vw, 40px)",
//               color: "#b45309",
//               fontWeight: "700",
//               marginBottom: "20px",
//             }}
//           >
//             KESHAVOPADESH TRUST
//           </h2>
//           <p
//             style={{
//               fontSize: "22px",
//               fontStyle: "italic",
//               color: "#555",
//               maxWidth: "800px",
//               margin: "0 auto",
//               lineHeight: "1.6",
//             }}
//           >
//             सेवा ही सच्चा धर्म है • Service is the True Religion 🌸
//           </p>
//         </div>

//         {/* Trust History Section */}
//         <div
//           style={{
//             background: "rgba(255,255,255,0.85)",
//             backdropFilter: "blur(12px)",
//             borderRadius: "24px",
//             padding: "45px",
//             marginBottom: "60px",
//             boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
//             border: "1px solid rgba(249,115,22,0.25)",
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "34px",
//               color: "#c2410c",
//               marginBottom: "30px",
//               textAlign: "center",
//               borderBottom: "3px solid #f97316",
//               paddingBottom: "15px",
//             }}
//           >
//             🕉️ Trust History / ट्रस्ट इतिहास
//           </h2>
//           <p style={{ fontSize: "18px", lineHeight: "1.9", color: "#333", marginBottom: "30px" }}>
//             केशवोपदेश ट्रस्ट की स्थापना श्रीहरि केशव के पावन उपदेशों से प्रेरित होकर हुई। हमारा उद्देश्य आध्यात्मिक जागृति फैलाना, निःस्वार्थ समाज सेवा करना और सनातन संस्कृति को जीवंत रखना है।
//             <br /><br />
//             Keshavopadesh Trust was founded under the divine inspiration of Lord Keshav's teachings. Our aim is to awaken spirituality, serve society selflessly, and preserve eternal Sanatan values.
//           </p>
//           {/* Replaced with Trust Logo */}
//           <div style={{ textAlign: "center", margin: "35px 0" }}>
//             <img
//               src="/Image/t2.jpeg"
//               alt="Keshavopadesh Trust Logo"
//               style={{
//                 maxWidth: "100%",
//                 height: "auto",
//                 maxHeight: "400px", // Adjust as needed to fit nicely
//                 borderRadius: "20px",
//                 boxShadow: "0 10px 35px rgba(249,115,22,0.3)",
//                 transition: "transform 0.4s ease",
//                 objectFit: "contain",
//               }}
//               onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
//               onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
//             />
//             <p style={{ fontSize: "15px", color: "#666", marginTop: "12px", fontStyle: "italic" }}>
//               केशवोपदेश ट्रस्ट का प्रतीक चिन्ह • Keshavopadesh Trust Logo
//             </p>
//           </div>
//         </div>

//         {/* Founder Message */}
//         <div
//           style={{
//             background: "linear-gradient(135deg, #fff7ed, #ffeedb)",
//             borderRadius: "24px",
//             padding: "45px",
//             marginBottom: "60px",
//             boxShadow: "0 12px 40px rgba(249,115,22,0.2)",
//             border: "1px dashed #f97316",
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "34px",
//               color: "#ea580c",
//               marginBottom: "30px",
//               textAlign: "center",
//             }}
//           >
//             🙏 संस्थापक संदेश / Founder Message
//           </h2>
//           <p
//             style={{
//               fontSize: "20px",
//               lineHeight: "1.9",
//               fontStyle: "italic",
//               color: "#2c2c2c",
//               textAlign: "center",
//               maxWidth: "900px",
//               margin: "0 auto",
//             }}
//           >
//             “सच्चा धर्म किताबों या मंदिरों में नहीं, बल्कि हर प्राणी के प्रति करुणा, सेवा और सदाचार में बसता है। हमारा संकल्प है हर हृदय में केशव की ज्योति प्रज्वलित करना और समाज को प्रेम से बाँधना।”
//             <br /><br />
//             “True religion is not confined to scriptures or temples — it lives in compassion, service, and righteous living. We are committed to awakening the divine light in every heart and uniting society through selfless love.”
//           </p>
//         </div>

//         {/* Vision & Mission */}
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
//             gap: "35px",
//             marginBottom: "60px",
//           }}
//         >
//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "35px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderTop: "4px solid #f97316",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#f97316", marginBottom: "25px", textAlign: "center" }}>
//               🎯 Vision / दृष्टिकोण
//             </h2>
//             <p style={{ fontSize: "18px", lineHeight: "1.8", textAlign: "center" }}>
//               एक ऐसा समाज रचना जो नैतिकता, आध्यात्मिकता और सामाजिक उत्तरदायित्व से परिपूर्ण हो — सनातन मूल्यों पर आधारित।
//               <br /><br />
//               To create a society strong in morality, awakened in spirituality, and responsible socially — firmly rooted in Sanatan values.
//             </p>
//           </div>
//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "35px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderTop: "4px solid #ea580c",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px", textAlign: "center" }}>
//               🎯 Mission / संकल्प
//             </h2>
//             <ul style={{ listStyle: "none", padding: 0, fontSize: "17px", lineHeight: "2.1" }}>
//               <li>→ सनातन धर्म का संरक्षण एवं प्रसार</li>
//               <li>→ धार्मिक अनुष्ठान, कथा-कीर्तन, सामूहिक भंडारा</li>
//               <li>→ समाज सेवा — शिक्षा, चिकित्सा, आपदा राहत</li>
//               <li>→ युवा पीढ़ी में संस्कार एवं आध्यात्मिक विकास</li>
//               <li>→ करुणा, सद्भाव और एकता का प्रसार</li>
//             </ul>
//           </div>
//         </div>

//         {/* Seva Image */}
//         <div style={{ textAlign: "center", margin: "50px 0" }}>
//           <img
//             src="https://guptvrindavandham.org/media/landingpage/Annadaan_5.jpg"
//             alt="Community Seva and Bhandara"
//             style={{
//               maxWidth: "100%",
//               borderRadius: "20px",
//               boxShadow: "0 10px 35px rgba(0,0,0,0.2)",
//               transition: "transform 0.4s ease",
//             }}
//             onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
//             onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
//           />
//           <p style={{ fontSize: "16px", color: "#666", marginTop: "15px", fontStyle: "italic" }}>
//             निःस्वार्थ सेवा का दृश्य • Glimpse of Selfless Seva & Community Service
//           </p>
//         </div>

//         {/* Core Values */}
//         <div
//           style={{
//             background: "rgba(255,245,235,0.95)",
//             borderRadius: "24px",
//             padding: "45px",
//             marginBottom: "60px",
//             textAlign: "center",
//           }}
//         >
//           <h2 style={{ fontSize: "34px", color: "#c2410c", marginBottom: "35px" }}>
//             🕉️ Core Dharmik Values / मूल सनातन मूल्य
//           </h2>
//           <div
//             style={{
//               display: "flex",
//               flexWrap: "wrap",
//               gap: "25px",
//               justifyContent: "center",
//             }}
//           >
//             {["सत्य / Truth", "अहिंसा / Non-Violence", "सेवा / Service", "करुणा / Compassion", "अनुशासन / Discipline", "निःस्वार्थता / Selflessness"].map(
//               (value, i) => (
//                 <div
//                   key={i}
//                   style={{
//                     background: "white",
//                     border: "3px solid #f97316",
//                     borderRadius: "16px",
//                     padding: "25px 35px",
//                     minWidth: "200px",
//                     fontSize: "19px",
//                     fontWeight: "700",
//                     color: "#333",
//                     boxShadow: "0 6px 20px rgba(249,115,22,0.2)",
//                     transition: "transform 0.3s ease",
//                   }}
//                   onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
//                   onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
//                 >
//                   {value}
//                 </div>
//               )
//             )}
//           </div>
//         </div>

//         {/* Registration & Timeline */}
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "40px" }}>
//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "40px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderLeft: "5px solid #f97316",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px" }}>
//               📜 Registration Details / पंजीकरण विवरण
//             </h2>
//             <p style={{ fontSize: "17px", lineHeight: "1.9" }}>
//               • Registered Public Charitable Trust<br />
//               • 80G Tax Exemption Approved (Donations Tax-Deductible)<br />
//               • 12A Registered • PAN & Other Compliances<br />
//               • Fully Transparent & Accountable Seva Operations
//             </p>
//           </div>
//           <div
//             style={{
//               background: "white",
//               borderRadius: "20px",
//               padding: "40px",
//               boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//               borderLeft: "5px solid #c2410c",
//             }}
//           >
//             <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px" }}>
//               📅 Journey Timeline / यात्रा का समयक्रम
//             </h2>
//             <ul style={{ listStyle: "none", padding: 0, fontSize: "17px", lineHeight: "2.3" }}>
//               <li><strong>2020</strong> — ट्रस्ट की स्थापना / Trust Founded</li>
//               <li><strong>2021–2022</strong> — प्रथम भंडारा एवं सत्संग / First Bhandara & Satsang</li>
//               <li><strong>2023</strong> — युवा संस्कार शिविर आरंभ / Youth Sanskar Camps Launched</li>
//               <li><strong>2024</strong> — चिकित्सा शिविर, शिक्षा सहायता / Medical Camps & Education Support</li>
//               <li><strong>2025+</strong> — डिजिटल जागृति एवं वैश्विक प्रसार / Digital Outreach & Global Expansion</li>
//             </ul>
//           </div>
//         </div>

//         {/* Closing Divine Note */}
//         <div
//           style={{
//             textAlign: "center",
//             marginTop: "90px",
//             padding: "50px 30px",
//             fontStyle: "italic",
//             color: "#444",
//             fontSize: "21px",
//             borderTop: "3px solid #f97316",
//             borderBottom: "3px solid #f97316",
//             maxWidth: "900px",
//             marginLeft: "auto",
//             marginRight: "auto",
//           }}
//         >
//           <p>“जब सेवा भाव से हो, तो हर कार्य पूजा बन जाता है। हर हाथ जो सेवा में उठे, वही श्रीहरि का हाथ है।”</p>
//           <p style={{ marginTop: "20px", color: "#c2410c", fontWeight: "600" }}>
//             “When performed with the spirit of service, every action becomes worship. Every hand raised in seva is the hand of Shri Hari.”
//           </p>
//           <div style={{ fontSize: "42px", marginTop: "30px", opacity: 0.9 }}>
//             🌺 🙏 🪔 🌸
//           </div>
//         </div>
//       </div>

//       {/* Pulse Animation for Logo */}
//       <style jsx global>{`
//         @keyframes pulseGlow {
//           from { box-shadow: 0 0 25px rgba(249,115,22,0.5); }
//           to { box-shadow: 0 0 50px rgba(249,115,22,0.8); }
//         }
//       `}</style>
//     </div>
//   );
// }
// export default About;


function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fffaf0 0%, #fff0e6 50%, #ffe4d9 100%)",
        padding: "80px 20px 100px",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: "#2d1a0d",
      }}
    >
      <div className="container" style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header with Logo */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <img
            src="/Image/t11.jpeg"
            alt="Keshavopadesh Trust Logo"
            style={{
              height: "180px",
              width: "auto",
              maxWidth: "280px",
              objectFit: "contain",
              marginBottom: "25px",
              borderRadius: "50%",
              boxShadow: "0 0 40px rgba(249,115,22,0.5)",
              animation: "pulseGlow 4s infinite alternate",
              border: "4px solid #f97316",
              background: "white",
              padding: "8px",
            }}
          />
          <h1
            style={{
              fontSize: "clamp(48px, 7vw, 72px)",
              fontWeight: "900",
              background: "linear-gradient(90deg, #f97316, #ea580c, #c2410c, #b45309)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "15px",
              letterSpacing: "2px",
            }}
          >
            केशवोपदेश ट्रस्ट
          </h1>
          <h2
            style={{
              fontSize: "clamp(26px, 4.5vw, 40px)",
              color: "#b45309",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            KESHAVOPADESH TRUST
          </h2>
          <p
            style={{
              fontSize: "22px",
              fontStyle: "italic",
              color: "#555",
              maxWidth: "800px",
              margin: "0 auto",
              lineHeight: "1.6",
            }}
          >
            सेवा ही सच्चा धर्म है • Service is the True Religion 🌸
          </p>
        </div>

        {/* Trust History Section */}
        <div
          style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(12px)",
            borderRadius: "24px",
            padding: "45px",
            marginBottom: "60px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
            border: "1px solid rgba(249,115,22,0.25)",
          }}
        >
          <h2
            style={{
              fontSize: "34px",
              color: "#c2410c",
              marginBottom: "30px",
              textAlign: "center",
              borderBottom: "3px solid #f97316",
              paddingBottom: "15px",
            }}
          >
            🕉️ Trust History / ट्रस्ट इतिहास
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.9", color: "#333", marginBottom: "30px" }}>
            केशवोपदेश ट्रस्ट की स्थापना श्रीहरि केशव के पावन उपदेशों से प्रेरित होकर हुई। हमारा उद्देश्य आध्यात्मिक जागृति फैलाना, निःस्वार्थ समाज सेवा करना और सनातन संस्कृति को जीवंत रखना है।
            <br /><br />
            Keshavopadesh Trust was founded under the divine inspiration of Lord Keshav's teachings. Our aim is to awaken spirituality, serve society selflessly, and preserve eternal Sanatan values.
          </p>
          {/* Trust Logo in History */}
          <div style={{ textAlign: "center", margin: "35px 0" }}>
            <img
              src="/Image/t2.jpeg"
              alt="Keshavopadesh Trust Logo"
              style={{
                maxWidth: "300%",
                height: "auto",
                
                borderRadius: "20px",
                boxShadow: "0 10px 35px rgba(249,115,22,0.3)",
                transition: "transform 0.4s ease",
                objectFit: "contain",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
            <p style={{ fontSize: "15px", color: "#666", marginTop: "12px", fontStyle: "italic" }}>
              केशवोपदेश ट्रस्ट का प्रतीक चिन्ह • Keshavopadesh Trust Logo
            </p>
          </div>
        </div>

        {/* Founder Message */}
        <div
          style={{
            background: "linear-gradient(135deg, #fff7ed, #ffeedb)",
            borderRadius: "24px",
            padding: "45px",
            marginBottom: "60px",
            boxShadow: "0 12px 40px rgba(249,115,22,0.2)",
            border: "1px dashed #f97316",
          }}
        >
          <h2
            style={{
              fontSize: "34px",
              color: "#ea580c",
              marginBottom: "30px",
              textAlign: "center",
            }}
          >
            🙏 संस्थापक संदेश / Founder Message
          </h2>
          <p
            style={{
              fontSize: "20px",
              lineHeight: "1.9",
              fontStyle: "italic",
              color: "#2c2c2c",
              textAlign: "center",
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            “सच्चा धर्म किताबों या मंदिरों में नहीं, बल्कि हर प्राणी के प्रति करुणा, सेवा और सदाचार में बसता है। हमारा संकल्प है हर हृदय में केशव की ज्योति प्रज्वलित करना और समाज को प्रेम से बाँधना।”
            <br /><br />
            “True religion is not confined to scriptures or temples — it lives in compassion, service, and righteous living. We are committed to awakening the divine light in every heart and uniting society through selfless love.”
          </p>
        </div>

        {/* Vision & Mission */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
            gap: "35px",
            marginBottom: "60px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "35px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              borderTop: "4px solid #f97316",
            }}
          >
            <h2 style={{ fontSize: "30px", color: "#f97316", marginBottom: "25px", textAlign: "center" }}>
              🎯 Vision / दृष्टिकोण
            </h2>
            <p style={{ fontSize: "18px", lineHeight: "1.8", textAlign: "center" }}>
              एक ऐसा समाज रचना जो नैतिकता, आध्यात्मिकता और सामाजिक उत्तरदायित्व से परिपूर्ण हो — सनातन मूल्यों पर आधारित।
              <br /><br />
              To create a society strong in morality, awakened in spirituality, and responsible socially — firmly rooted in Sanatan values.
            </p>
          </div>
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "35px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              borderTop: "4px solid #ea580c",
            }}
          >
            <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px", textAlign: "center" }}>
              🎯 Mission / संकल्प
            </h2>
            <ul style={{ listStyle: "none", padding: 0, fontSize: "17px", lineHeight: "2.1" }}>
              <li>→ सनातन धर्म का संरक्षण एवं प्रसार</li>
              <li>→ धार्मिक अनुष्ठान, कथा-कीर्तन, सामूहिक भंडारा</li>
              <li>→ समाज सेवा — शिक्षा, चिकित्सा, आपदा राहत</li>
              <li>→ युवा पीढ़ी में संस्कार एवं आध्यात्मिक विकास</li>
              <li>→ करुणा, सद्भाव और एकता का प्रसार</li>
            </ul>
          </div>
        </div>

        {/* Seva Image */}
        <div style={{ textAlign: "center", margin: "50px 0" }}>
          <img
            src="https://guptvrindavandham.org/media/landingpage/Annadaan_5.jpg"
            alt="Community Seva and Bhandara"
            style={{
              maxWidth: "100%",
              borderRadius: "20px",
              boxShadow: "0 10px 35px rgba(0,0,0,0.2)",
              transition: "transform 0.4s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
          <p style={{ fontSize: "16px", color: "#666", marginTop: "15px", fontStyle: "italic" }}>
            निःस्वार्थ सेवा का दृश्य • Glimpse of Selfless Seva & Community Service
          </p>
        </div>

        {/* Core Values */}
        <div
          style={{
            background: "rgba(255,245,235,0.95)",
            borderRadius: "24px",
            padding: "45px",
            marginBottom: "60px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "34px", color: "#c2410c", marginBottom: "35px" }}>
            🕉️ Core Dharmik Values / मूल सनातन मूल्य
          </h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "25px",
              justifyContent: "center",
            }}
          >
            {["सत्य / Truth", "अहिंसा / Non-Violence", "सेवा / Service", "करुणा / Compassion", "अनुशासन / Discipline", "निःस्वार्थता / Selflessness"].map(
              (value, i) => (
                <div
                  key={i}
                  style={{
                    background: "white",
                    border: "3px solid #f97316",
                    borderRadius: "16px",
                    padding: "25px 35px",
                    minWidth: "200px",
                    fontSize: "19px",
                    fontWeight: "700",
                    color: "#333",
                    boxShadow: "0 6px 20px rgba(249,115,22,0.2)",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                  {value}
                </div>
              )
            )}
          </div>
        </div>

        {/* Registration & Timeline */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "40px" }}>
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              borderLeft: "5px solid #f97316",
            }}
          >
            <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px" }}>
              📜 Registration Details / पंजीकरण विवरण
            </h2>
            <p style={{ fontSize: "17px", lineHeight: "1.9" }}>
              • Registered Public Charitable Trust<br />
              • 80G Tax Exemption Approved (Donations Tax-Deductible)<br />
              • 12A Registered • PAN & Other Compliances<br />
              • Fully Transparent & Accountable Seva Operations
            </p>
          </div>
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "40px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              borderLeft: "5px solid #c2410c",
            }}
          >
            <h2 style={{ fontSize: "30px", color: "#ea580c", marginBottom: "25px" }}>
              📅 Journey Timeline / यात्रा का समयक्रम
            </h2>
            <ul style={{ listStyle: "none", padding: 0, fontSize: "17px", lineHeight: "2.3" }}>
              <li><strong>2020</strong> — ट्रस्ट की स्थापना / Trust Founded</li>
              <li><strong>2021–2022</strong> — प्रथम भंडारा एवं सत्संग / First Bhandara & Satsang</li>
              <li><strong>2023</strong> — युवा संस्कार शिविर आरंभ / Youth Sanskar Camps Launched</li>
              <li><strong>2024</strong> — चिकित्सा शिविर, शिक्षा सहायता / Medical Camps & Education Support</li>
              <li><strong>2025+</strong> — डिजिटल जागृति एवं वैश्विक प्रसार / Digital Outreach & Global Expansion</li>
            </ul>
          </div>
        </div>

        {/* Unique Design - Our Trust Members Section */}
        <div
          style={{
            background: "linear-gradient(135deg, #f97316, #ea580c, #c2410c)",
            borderRadius: "30px",
            padding: "50px 30px",
            margin: "80px 0 60px",
            boxShadow: "0 15px 50px rgba(249,115,22,0.4)",
            textAlign: "center",
            border: "4px double #fffaf0",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative overlay */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.15) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />

          <h2
            style={{
              fontSize: "clamp(36px, 6vw, 48px)",
              color: "white",
              fontWeight: "900",
              marginBottom: "40px",
              textShadow: "0 3px 10px rgba(0,0,0,0.4)",
              letterSpacing: "1.5px",
            }}
          >
            🌟  Trust DEED 🌟
          </h2>

          <div style={{ textAlign: "center" }}>
            <img
              src="/Image/t51.jpeg"
              alt="Keshavopadesh Trust Members Team"
              style={{
                maxWidth: "100%",
                height: "auto",
                maxHeight: "1000px",
                borderRadius: "24px",
                boxShadow: "0 12px 45px rgba(0,0,0,0.3)",
                border: "6px solid #fffaf0",
                transition: "transform 0.5s ease, box-shadow 0.5s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(249,115,22,0.5)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 12px 45px rgba(0,0,0,0.3)";
              }}
            />
            <p
              style={{
                fontSize: "18px",
                color: "#fffaf0",
                marginTop: "20px",
                fontStyle: "italic",
                textShadow: "0 1px 4px rgba(0,0,0,0.5)",
              }}
            >
              एकजुट होकर सेवा में समर्पित हमारी टीम • Our united team dedicated to selfless Seva 🙏
            </p>
          </div>
        </div>

        {/* Closing Divine Note */}
        <div
          style={{
            textAlign: "center",
            marginTop: "90px",
            padding: "50px 30px",
            fontStyle: "italic",
            color: "#444",
            fontSize: "21px",
            borderTop: "3px solid #f97316",
            borderBottom: "3px solid #f97316",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <p>“जब सेवा भाव से हो, तो हर कार्य पूजा बन जाता है। हर हाथ जो सेवा में उठे, वही श्रीहरि का हाथ है।”</p>
          <p style={{ marginTop: "20px", color: "#c2410c", fontWeight: "600" }}>
            “When performed with the spirit of service, every action becomes worship. Every hand raised in seva is the hand of Shri Hari.”
          </p>
          <div style={{ fontSize: "42px", marginTop: "30px", opacity: 0.9 }}>
            🌺 🙏 🪔 🌸
          </div>
        </div>
      </div>

      {/* Pulse Animation */}
      <style jsx global>{`
        @keyframes pulseGlow {
          from { box-shadow: 0 0 25px rgba(249,115,22,0.5); }
          to { box-shadow: 0 0 50px rgba(249,115,22,0.8); }
        }
      `}</style>
    </div>
  );
}

export default About;