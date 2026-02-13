
// function Donate() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(135deg, #fffaf0 0%, #fff0e6 50%, #ffe4d9 100%)",
//         padding: "80px 20px 120px",
//         fontFamily: "'Segoe UI', system-ui, sans-serif",
//         color: "#2d1a0d",
//       }}
//     >
//       <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
//         {/* Header - Divine Appeal */}
//         <div style={{ textAlign: "center", marginBottom: "70px" }}>
//           <div
//             style={{
//               fontSize: "140px",
//               color: "#f97316",
//               marginBottom: "25px",
//               textShadow: "0 0 40px rgba(249,115,22,0.5)",
//             }}
//           >
//             🕉️
//           </div>
//           <h1
//             style={{
//               fontSize: "clamp(48px, 7vw, 72px)",
//               fontWeight: "900",
//               background: "linear-gradient(90deg, #f97316, #ea580c, #c2410c)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               marginBottom: "15px",
//             }}
//           >
//             केशवोपदेश ट्रस्ट
//           </h1>
//           <h2
//             style={{
//               fontSize: "clamp(28px, 5vw, 42px)",
//               color: "#b45309",
//               marginBottom: "25px",
//             }}
//           >
//             Donate with Devotion / भक्ति भाव से दान करें
//           </h2>
//           <p
//             style={{
//               fontSize: "22px",
//               fontStyle: "italic",
//               color: "#444",
//               maxWidth: "800px",
//               margin: "0 auto 30px",
//               lineHeight: "1.6",
//             }}
//           >
//             “दानं भोगं च रक्षणं च... सेवा ही केशव का उपदेश है।  
//             आपका एक छोटा सा योगदान किसी के जीवन में अनंत प्रकाश भर सकता है।”
//             <br /><br />
//             “Your one act of daan can become the light that ends someone's darkness forever.”
//           </p>
//         </div>

//         {/* Emotional Donation Message */}
//         <div
//           style={{
//             background: "rgba(255,255,255,0.85)",
//             backdropFilter: "blur(12px)",
//             borderRadius: "24px",
//             padding: "50px 40px",
//             marginBottom: "60px",
//             boxShadow: "0 12px 45px rgba(249,115,22,0.25)",
//             border: "1px solid rgba(249,115,22,0.3)",
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "36px",
//               color: "#c2410c",
//               marginBottom: "30px",
//               textAlign: "center",
//             }}
//           >
//             🙏 हृदय से अपील / Heartfelt Appeal
//           </h2>
//           <p style={{ fontSize: "19px", lineHeight: "1.9", color: "#333", marginBottom: "25px" }}>
//             कल्पना कीजिए... एक गरीब बच्चा जो भूखा सोता है, एक वृद्ध माँ जिसके पास दवा के पैसे नहीं, एक युवा जो नशे की दलदल में फँसा है और एक आशा की किरण तलाश रहा है।
//             <br /><br />
//             आपके सामने बैठा वह बच्चा, वह माँ, वह युवा — आज आपकी एक मुस्कान, एक सहारा, एक छोटा सा दान इंतजार कर रहा है।
//             <br /><br />
//             श्रीहरि केशव कहते हैं — <strong>“दानं भोगं च रक्षणं च...”</strong> — दान से ही जीवन का सच्चा सुख मिलता है।  
//             आपका दान केवल पैसा नहीं, बल्कि किसी के आँसू पोंछने वाली रुमाल, किसी के पेट में रोटी, किसी के मन में आशा, और किसी के जीवन में श्रीहरि की कृपा बन जाता है।
//             <br /><br />
//             <strong>आज आप दान देकर न केवल उनकी मदद करेंगे, बल्कि अपने कर्मों से स्वयं को भी पवित्र करेंगे।</strong>
//           </p>
//           <p
//             style={{
//               fontSize: "20px",
//               fontStyle: "italic",
//               color: "#555",
//               textAlign: "center",
//               marginTop: "30px",
//             }}
//           >
//             “एक हाथ जो सेवा में बढ़े, वही श्रीहरि का हाथ है।  
//             क्या आप अपना हाथ बढ़ाएँगे?”
//           </p>
//         </div>

//         {/* Why Donate - Emotional Cards */}
//         <div style={{ marginBottom: "60px" }}>
//           <h2
//             style={{
//               fontSize: "34px",
//               color: "#ea580c",
//               textAlign: "center",
//               marginBottom: "40px",
//             }}
//           >
//             ❤️ क्यों दान करें? / Why Your Daan Matters
//           </h2>
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
//               gap: "30px",
//             }}
//           >
//             {[
//               {
//                 emoji: "🛕",
//                 title: "धर्म की रक्षा / Protect Sanatan Dharma",
//                 desc: "आपका दान मंदिरों में पूजा, कथा-कीर्तन और सनातन मूल्यों के प्रसार में मदद करता है।",
//               },
//               {
//                 emoji: "🤲",
//                 title: "गरीब-जरूरतमंद की सहायता / Help the Helpless",
//                 desc: "भूखे पेट, दवा के अभाव में तड़पते जीवन को राहत — आपकी कृपा से हजारों आँखें नम होकर मुस्कुराती हैं।",
//               },
//               {
//                 emoji: "📚",
//                 title: "शिक्षा और संस्कार / Education & Sanskar",
//                 desc: "बच्चों को पढ़ाई, युवाओं को नशामुक्ति और नैतिक शिक्षा — आप उनके सपनों का आधार बनते हैं।",
//               },
//               {
//                 emoji: "🩺",
//                 title: "स्वास्थ्य सेवा / Medical Seva",
//                 desc: "मुफ्त चिकित्सा शिविर, दवाइयाँ और ऑपरेशन — आपका दान किसी की जान बचाता है।",
//               },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 style={{
//                   background: "white",
//                   borderRadius: "16px",
//                   padding: "30px",
//                   boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
//                   borderTop: "4px solid #f97316",
//                   textAlign: "center",
//                 }}
//               >
//                 <div style={{ fontSize: "48px", marginBottom: "15px" }}>{item.emoji}</div>
//                 <h3 style={{ fontSize: "24px", color: "#c2410c", marginBottom: "15px" }}>
//                   {item.title}
//                 </h3>
//                 <p style={{ fontSize: "17px", color: "#444" }}>{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Bank Details + UPI - UPDATED WITH YOUR REAL QR */}
//         <div
//           style={{
//             background: "rgba(255,245,235,0.9)",
//             borderRadius: "24px",
//             padding: "45px",
//             marginBottom: "60px",
//             textAlign: "center",
//           }}
//         >
//           <h2 style={{ fontSize: "34px", color: "#c2410c", marginBottom: "30px" }}>
//             💳 दान कैसे करें / How to Donate
//           </h2>

//           <div style={{ marginBottom: "40px" }}>
//             <h3 style={{ fontSize: "26px", color: "#ea580c", marginBottom: "20px" }}>
//               Bank Transfer Details
//             </h3>
//             <p style={{ fontSize: "18px", lineHeight: "2", color: "#333" }}>
//               <strong>Account Name:</strong> KESHAVOPADESH TRUST<br />
//               <strong>Account Number:</strong> XXXXXXXXXXXXX<br />
//               <strong>IFSC Code:</strong> XXXXXXXX<br />
//               <strong>Bank:</strong> [Bank Name Branch]
//             </p>
//           </div>

//           <div style={{ marginBottom: "40px" }}>
//             <h3 style={{ fontSize: "26px", color: "#ea580c", marginBottom: "20px" }}>
//               UPI / QR Code
//             </h3>
            
//             <img
//               src="/Image/QRCODE.jpeg"   // ← Yeh line main update ki hai (public/Image/QRCODE.jpeg)
//               alt="Scan & Pay - SIRI PARAMAHANSA SWAMI UPI QR Code"
//               style={{
//                 width: "300px",
//                 height: "300px",
//                 objectFit: "contain",
//                 borderRadius: "20px",
//                 boxShadow: "0 15px 40px rgba(201, 65, 12, 0.35)",
//                 margin: "20px auto",
//                 display: "block",
//                 border: "6px solid #f97316",
//                 background: "#fff",
//                 padding: "12px",
//               }}
//             />
            
//             <p style={{ 
//               fontSize: "19px", 
//               fontWeight: "600", 
//               color: "#c2410c", 
//               marginTop: "15px",
//               lineHeight: "1.6"
//             }}>
//               Scan & Pay instantly<br />
//               <strong>UPI ID:</strong> 7011936742m@pnb<br />
//               <strong>Merchant:</strong> SIRI PARAMAHANSA SWAMI
//             </p>
//           </div>

//           <p style={{ fontSize: "20px", fontWeight: "600", color: "#c2410c" }}>
//             80G Eligible — आपका दान टैक्स में छूट योग्य है।
//           </p>
//         </div>

//         {/* Contact & Final Emotional Close */}
//         <div style={{ textAlign: "center" }}>
//           <h2 style={{ fontSize: "32px", color: "#ea580c", marginBottom: "25px" }}>
//             📞 संपर्क करें / Get in Touch
//           </h2>
//           <p style={{ fontSize: "20px", color: "#333", marginBottom: "30px" }}>
//             +91 XXXXXXXXXX | keshvopadeshtrust@gmail.com
//           </p>

//           <div
//             style={{
//               fontSize: "22px",
//               fontStyle: "italic",
//               color: "#555",
//               maxWidth: "900px",
//               margin: "0 auto 40px",
//               lineHeight: "1.7",
//             }}
//           >
//             “आपका दान केवल धन नहीं — किसी माँ की दुआ, किसी बच्चे की मुस्कान, किसी बुजुर्ग की आशीर्वाद है।  
//             श्रीहरि आपकी भक्ति को स्वीकार करें और आपके जीवन को आनंद से भर दें।”
//             <br /><br />
//             <strong style={{ color: "#c2410c" }}>धन्यवाद, आपका एक कदम हजारों जीवन बदल सकता है। जय श्रीहरि!</strong>
//           </div>

//           <div style={{ fontSize: "48px", opacity: 0.9 }}>🌺 🙏 🪔 🌸</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Donate;
function Donate() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fffaf0 0%, #fff0e6 50%, #ffe4d9 100%)",
        padding: "80px 20px 120px",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: "#2d1a0d",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header - Divine Appeal with QR instead of big Om */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <img
            src="/Image/QRCODE.jpeg"
            alt="Quick Scan & Donate - SIRI PARAMAHANSA SWAMI"
            style={{
              width: "220px",
              height: "220px",
              objectFit: "contain",
              borderRadius: "16px",
              boxShadow: "0 10px 30px rgba(249,115,22,0.4)",
              marginBottom: "30px",
              border: "5px solid #f97316",
              background: "white",
              padding: "10px",
            }}
          />
          
          <h1
            style={{
              fontSize: "clamp(48px, 7vw, 72px)",
              fontWeight: "900",
              background: "linear-gradient(90deg, #f97316, #ea580c, #c2410c)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "15px",
            }}
          >
            केशवोपदेश ट्रस्ट
          </h1>
          <h2
            style={{
              fontSize: "clamp(28px, 5vw, 42px)",
              color: "#b45309",
              marginBottom: "25px",
            }}
          >
            Donate with Devotion / भक्ति भाव से दान करें
          </h2>
          <p
            style={{
              fontSize: "22px",
              fontStyle: "italic",
              color: "#444",
              maxWidth: "800px",
              margin: "0 auto 30px",
              lineHeight: "1.6",
            }}
          >
            “दानं भोगं च रक्षणं च... सेवा ही केशव का उपदेश है।  
            आपका एक छोटा सा योगदान किसी के जीवन में अनंत प्रकाश भर सकता है।”
            <br /><br />
            <strong>Scan ऊपर वाला QR तुरंत दान करने के लिए ↓</strong>
          </p>
        </div>

        {/* Emotional Donation Message */}
        <div
          style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(12px)",
            borderRadius: "24px",
            padding: "50px 40px",
            marginBottom: "60px",
            boxShadow: "0 12px 45px rgba(249,115,22,0.25)",
            border: "1px solid rgba(249,115,22,0.3)",
          }}
        >
          <h2
            style={{
              fontSize: "36px",
              color: "#c2410c",
              marginBottom: "30px",
              textAlign: "center",
            }}
          >
            🙏 हृदय से अपील / Heartfelt Appeal
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.9", color: "#333", marginBottom: "25px" }}>
            कल्पना कीजिए... एक गरीब बच्चा जो भूखा सोता है, एक वृद्ध माँ जिसके पास दवा के पैसे नहीं, एक युवा जो नशे की दलदल में फँसा है और एक आशा की किरण तलाश रहा है।
            <br /><br />
            आपके सामने बैठा वह बच्चा, वह माँ, वह युवा — आज आपकी एक मुस्कान, एक सहारा, एक छोटा सा दान इंतजार कर रहा है।
            <br /><br />
            श्रीहरि केशव कहते हैं — <strong>“दानं भोगं च रक्षणं च...”</strong> — दान से ही जीवन का सच्चा सुख मिलता है।  
            आपका दान केवल पैसा नहीं, बल्कि किसी के आँसू पोंछने वाली रुमाल, किसी के पेट में रोटी, किसी के मन में आशा, और किसी के जीवन में श्रीहरि की कृपा बन जाता है।
            <br /><br />
            <strong>आज आप दान देकर न केवल उनकी मदद करेंगे, बल्कि अपने कर्मों से स्वयं को भी पवित्र करेंगे।</strong>
          </p>
          <p
            style={{
              fontSize: "20px",
              fontStyle: "italic",
              color: "#555",
              textAlign: "center",
              marginTop: "30px",
            }}
          >
            “एक हाथ जो सेवा में बढ़े, वही श्रीहरि का हाथ है।  
            क्या आप अपना हाथ बढ़ाएँगे?”
          </p>
        </div>

        {/* Why Donate - Emotional Cards (10 items now) */}
        <div style={{ marginBottom: "60px" }}>
          <h2
            style={{
              fontSize: "34px",
              color: "#ea580c",
              textAlign: "center",
              marginBottom: "40px",
            }}
          >
            ❤️ क्यों दान करें? / Why Your Daan Matters
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "30px",
            }}
          >
            {[
              {
                emoji: "🛕",
                title: "धर्म की रक्षा / Protect Sanatan Dharma",
                desc: "आपका दान मंदिरों में पूजा, कथा-कीर्तन और सनातन मूल्यों के प्रसार में मदद करता है।",
              },
              {
                emoji: "🤲",
                title: "गरीब-जरूरतमंद की सहायता / Help the Helpless",
                desc: "भूखे पेट, दवा के अभाव में तड़पते जीवन को राहत — आपकी कृपा से हजारों आँखें नम होकर मुस्कुराती हैं।",
              },
              {
                emoji: "📚",
                title: "शिक्षा और संस्कार / Education & Sanskar",
                desc: "बच्चों को पढ़ाई, युवाओं को नशामुक्ति और नैतिक शिक्षा — आप उनके सपनों का आधार बनते हैं।",
              },
              {
                emoji: "🩺",
                title: "स्वास्थ्य सेवा / Medical Seva",
                desc: "मुफ्त चिकित्सा शिविर, दवाइयाँ और ऑपरेशन — आपका दान किसी की जान बचाता है।",
              },
              {
                emoji: "🐄",
                title: "गौ-रक्षा एवं संरक्षण / Cow Protection & Care",
                desc: "गौमाता की सेवा, गौशालाओं का पालन-पोषण और संरक्षण — आपका दान गौ-हत्या रोकने और धार्मिक परंपरा बचाने में सहायक है।",
              },
              {
                emoji: "🌿",
                title: "पर्यावरण संरक्षण / Environment Protection",
                desc: "वृक्षारोपण, नदी-तट सफाई और प्रकृति संरक्षण अभियान — आपका योगदान सृष्टि की रक्षा और आने वाली पीढ़ियों के लिए है।",
              },
              {
                emoji: "👵",
                title: "विधवा, वृद्ध एवं अनाथों की देखभाल / Care for Widows, Elderly & Orphans",
                desc: "विधवाओं, बुजुर्गों और अनाथ बच्चों को आश्रय, भोजन और सम्मानजनक जीवन — आप उनकी आँखों में आंसू की जगह मुस्कान लाते हैं।",
              },
              {
                emoji: "🚨",
                title: "आपदा राहत एवं पुनर्वास / Disaster Relief & Rehabilitation",
                desc: "बाढ़, सूखा, भूकंप पीड़ितों को तत्काल सहायता, भोजन, दवा और पुनर्वास — आपका दान जीवन बचाने वाला बनता है।",
              },
              {
                emoji: "🧘",
                title: "आध्यात्मिक शिक्षा एवं प्रवचन / Spiritual Education & Discourses",
                desc: "गीता-रामायण कक्षाएँ, भजन-कीर्तन और आध्यात्मिक शिविर — आपका दान लोगों को मोक्ष मार्ग पर ले जाता है।",
              },
              {
    emoji: "🪔",
    title: "मंदिर निर्माण एवं संरक्षण / Temple Construction & Preservation",
    desc: "प्राचीन मंदिरों की मरम्मत, नए मंदिर निर्माण और दीपक-पूजा का प्रबंध — आपका योगदान सनातन धर्म की ज्योति को सदियों तक जलाए रखता है।",
  },
  {
    emoji: "🍲",
    title: "अन्न दान एवं भोजन वितरण / Annadaan & Food Distribution",
    desc: "भूखे लोगों को प्रसाद रूपी भोजन, लंगर और मिड-डे मील — आपका दान किसी के पेट में रोटी और मन में भगवान की कृपा भरता है।",
  },
              {
                emoji: "🏛️",
                title: "सांस्कृतिक एवं धरोहर संरक्षण / Cultural & Heritage Preservation",
                desc: "प्राचीन मंदिरों, ग्रंथों और सनातन परंपराओं का संरक्षण — आपका दान हमारी सांस्कृतिक धरोहर को जीवित रखता है।",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "30px",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                  borderTop: "4px solid #f97316",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "48px", marginBottom: "15px" }}>{item.emoji}</div>
                <h3 style={{ fontSize: "24px", color: "#c2410c", marginBottom: "15px" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "17px", color: "#444" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bank Details + UPI (Second QR here) */}
        <div
          style={{
            background: "rgba(255,245,235,0.9)",
            borderRadius: "24px",
            padding: "45px",
            marginBottom: "60px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "34px", color: "#c2410c", marginBottom: "30px" }}>
            💳 दान कैसे करें / How to Donate
          </h2>

          <div style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "26px", color: "#ea580c", marginBottom: "20px" }}>
              Bank Transfer Details
            </h3>
            <p style={{ fontSize: "18px", lineHeight: "2", color: "#333" }}>
              <strong>Account Name:</strong> KESHAVOPADESH TRUST<br />
              <strong>Account Number:</strong> XXXXXXXXXXXXX<br />
              <strong>IFSC Code:</strong> XXXXXXXX<br />
              <strong>Bank:</strong> [Bank Name Branch]
            </p>
          </div>

          <div style={{ marginBottom: "40px" }}>
            <h3 style={{ fontSize: "26px", color: "#ea580c", marginBottom: "20px" }}>
              UPI / QR Code
            </h3>
           
            <img
              src="/Image/QRCODE.jpeg"
              alt="Scan & Pay - SIRI PARAMAHANSA SWAMI UPI QR Code"
              style={{
                width: "300px",
                height: "300px",
                objectFit: "contain",
                borderRadius: "20px",
                boxShadow: "0 15px 40px rgba(201, 65, 12, 0.35)",
                margin: "20px auto",
                display: "block",
                border: "6px solid #f97316",
                background: "#fff",
                padding: "12px",
              }}
            />
           
            <p style={{
              fontSize: "19px",
              fontWeight: "600",
              color: "#c2410c",
              marginTop: "15px",
              lineHeight: "1.6"
            }}>
              Scan & Pay instantly<br />
              <strong>UPI ID:</strong> 7011936742m@pnb<br />
              <strong>Merchant:</strong> SIRI PARAMAHANSA SWAMI
            </p>
          </div>

          <p style={{ fontSize: "20px", fontWeight: "600", color: "#c2410c" }}>
            80G Eligible — आपका दान टैक्स में छूट योग्य है।
          </p>
        </div>

        {/* Contact & Final Emotional Close */}
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "32px", color: "#ea580c", marginBottom: "25px" }}>
            📞 संपर्क करें / Get in Touch
          </h2>
          <p style={{ 
            fontSize: "20px", 
            color: "#b4490c", 
            fontWeight: "600", 
            marginBottom: "30px" 
          }}>
            +91 7393908693 | keshvopadeshtrust@gmail.com
          </p>

          <div
            style={{
              fontSize: "22px",
              fontStyle: "italic",
              color: "#555",
              maxWidth: "900px",
              margin: "0 auto 40px",
              lineHeight: "1.7",
            }}
          >
            “आपका दान केवल धन नहीं — किसी माँ की दुआ, किसी बच्चे की मुस्कान, किसी बुजुर्ग की आशीर्वाद है।  
            श्रीहरि आपकी भक्ति को स्वीकार करें और आपके जीवन को आनंद से भर दें।”
            <br /><br />
            <strong style={{ color: "#c2410c" }}>धन्यवाद, आपका एक कदम हजारों जीवन बदल सकता है। जय श्रीहरि!</strong>
          </div>

          <div style={{ fontSize: "48px", opacity: 0.9 }}>🌺 🙏 🪔 🌸</div>
        </div>
      </div>
    </div>
  );
}

export default Donate;