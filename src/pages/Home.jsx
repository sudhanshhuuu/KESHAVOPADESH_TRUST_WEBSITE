

import React from 'react';



function Home() {
  const objectives = [
    {
      hindi: "पंचतत्व (पृथ्वी, जल, अग्नि, वायु, आकाश) की शुद्धि हेतु जनजागरूकता और संरक्षण अभियान चलाना। हिंदू धर्म के आध्यात्मिक दृष्टिकोण से जुड़े इन पंचतत्वों का संरक्षण हेतु आर्थिक एवं तकनीकी सहायता प्रदान करना।",
      english: "Running awareness and conservation campaigns for the purification of the Panchtatva (Earth, Water, Fire, Air, Space). Providing economic and technical assistance for the protection of these Panchtatva elements from the spiritual perspective of Hinduism."
    },
    {
      hindi: "सार्वजनिक जीवन में शुद्धता और पवित्रता के माध्यम से मानव जीवन में आत्म-अनुशासन, मानसिक शांति, शारीरिक स्वास्थ्य और आध्यात्मिक जागरूकता को बढ़ावा देना। योग, प्राणायाम तथा संस्कारों की योग-साधना, ध्यान और जीवन मूल्यों के प्रशिक्षण द्वारा एक संतुलित, सकारात्मक और स्वस्थ समाज की स्थापना में सहयोग करना।",
      english: "Promoting self-discipline, mental peace, physical health, and spiritual awareness in human life through purity and sanctity in public life. Contributing to the establishment of a balanced, positive, and healthy society through training in yoga, pranayama, yogic practices of sacraments, meditation, and life values."
    },
    {
      hindi: "समाज में सभी धर्मनिरपेक्ष नागरिकों में आस्था, विश्वास और सद्भावनाओं को प्रबल करना तथा किसी भी प्रकार के धार्मिक कट्टरता एवं हिंसक मानसिकता को रोकने हेतु वैचारिक और शैक्षिक स्तर पर सक्रिय रहना, सामाजिक सद्भाव और धार्मिक सौहार्द को बनाए रखना।",
      english: "Strengthening faith, belief, and goodwill among all secular citizens in society, and remaining active at ideological and educational levels to prevent any form of religious extremism and violent mentality, while maintaining social harmony and religious brotherhood."
    },
    {
      hindi: "धार्मिक अपमान की घटनाओं पर कड़ा प्रतिवाद हेतु सहायता और समर्थन करना। जनजागरूकता अभियान चलाना। सोशल मीडिया प्लेटफार्मों और सामाजिक मंचों का सकारात्मक उपयोग करना।",
      english: "Providing assistance and support for strong protest against incidents of religious insult. Running public awareness campaigns. Making positive use of social media platforms and social forums."
    },
    {
      hindi: "सरकारी नीतियों में मानवीय-रूढ़िवादिता के अनुपालन में घटने वाले मामलों को चिन्हित कर विरोध एवं प्रतिवाद करना।",
      english: "Identifying cases arising from non-compliance with humanitarian traditions in government policies and opposing/protesting against them."
    },
    {
      hindi: "शांति और सद्भावपूर्ण उपासना एवं धर्म की रक्षा करना।",
      english: "Protecting peaceful and harmonious worship and religion."
    },
    {
      hindi: "न्याय के मार्ग पर, आस्था की रक्षा करना।",
      english: "Protecting faith on the path of justice."
    },
    {
      hindi: "महिलाओं और बच्चों को धार्मिक मूल्यों एवं आध्यात्मिक शिक्षा द्वारा मानसिक and आत्मिक बल प्रदान करना, जिससे वे जीवन में संयम, आत्म-संयम और शांति का अनुभव कर सकें।",
      english: "Providing mental and spiritual strength to women and children through religious values and spiritual education, enabling them to experience restraint, self-control, and peace in life."
    },
    {
      hindi: "महिलाओं और बालिकाओं के लिए आत्म-सुरक्षा (Self-Defense) प्रशिक्षण कार्यक्रम आयोजित करना, जैसे कराटे, योग, ध्यान एवं मानसिक सशक्तिकरण।",
      english: "Organizing self-defense training programs for women and girls, such as karate, yoga, meditation, and mental empowerment."
    },
    {
      hindi: "ग्रामीण एवं शहरी क्षेत्रों में महिलाओं और किशोरियों को कौशल विकास (Skill Development) जैसे सिलाई, कढ़ाई, डिजिटल साक्षरता, आयवर्धक उत्पाद निर्माण, हस्तशिल्प, इत्यादि में प्रशिक्षित कर रोजगार हेतु सक्षम करना एवं महिलाओं को सशक्त बनाना।",
      english: "Training women and adolescent girls in rural and urban areas in skill development such as sewing, embroidery, digital literacy, income-generating product manufacturing, handicrafts, etc., to make them capable of employment and empower women."
    },
    {
      hindi: "महिला एवं बाल हिंसा, दुष्कर्म, छेड़छाड़, घरेलू हिंसा, बाल विवाह और मानव तस्करी के विरुद्ध जन-जागरूकता अभियान चलाना, और पीड़ितों को कानूनी, मानसिक और आर्थिक सहायता उपलब्ध कराना।",
      english: "Running public awareness campaigns against violence against women and children, rape, molestation, domestic violence, child marriage, and human trafficking, and providing legal, mental, and economic assistance to victims."
    },
    {
      hindi: "स्वदेशी कला और संस्कृति से जोड़ते हुए उनका आत्म-विश्वास बढ़ाना, जैसे— वेद पाठम, गीता, पुराण, आदि के माध्यम से प्रेरणा देना।",
      english: "Enhancing their self-confidence by connecting them with indigenous art and culture, such as providing inspiration through Vedic recitation, Gita, Puranas, etc."
    },
    {
      hindi: "सुरक्षित मातृत्व, पोषण और बाल विकास पर आधारित शिविरों एवं धार्मिक आयुर्वेदिक चिकित्सा शिविरों का आयोजन करना।",
      english: "Organizing camps based on safe motherhood, nutrition, and child development, as well as religious Ayurvedic medical camps."
    },
    {
      hindi: "महिला समूहों (Self Help Groups) के माध्यम से समाज निर्माण, धार्मिक आयोजन, सरकारी योजनाएँ एवं सेवा कार्यों में महिलाओं की सक्रिय भागीदारी सुनिश्चित करना।",
      english: "Ensuring active participation of women in society building, religious events, government schemes, and service activities through women's Self Help Groups (SHGs)."
    },
    {
      hindi: "ग्रामीण और वंचित समुदायों तक मोबाइल मेडिकल यूनिट, हेल्थ क्लिनिक के माध्यम से गुणवत्तापूर्ण स्वास्थ्य सेवाएँ पहुँचाना। साथ ही आयुष्मान भारत, जन-औषधि केंद्र, आयुष्मान संजीवनी तथा टीकाकरण, स्वास्थ्य शिविर, मानसिक स्वास्थ्य, नेत्र जाँच केंद्र, अस्पतालों एवं सार्वजनिक स्वास्थ्य तंत्र का निर्माण करना, जिससे प्रत्येक नागरिक को सस्ती, सुलभ और गरिमापूर्ण चिकित्सा सेवा प्राप्त हो सके।",
      english: "Delivering quality health services to rural and deprived communities through mobile medical units and health clinics. Also establishing Ayushman Bharat, Jan Aushadhi Kendras, Ayushman Sanjeevani, vaccination, health camps, mental health services, eye check-up centers, hospitals, and public health systems so that every citizen can receive affordable, accessible, and dignified medical care."
    },
    {
      hindi: "वृद्धों एवं लाइलाज मरीजों के लिए उपशामक देखभाल (Palliative Care) की सुविधाएँ उपलब्ध कराना।",
      english: "Providing palliative care facilities for the elderly and terminally ill patients."
    },
    {
      hindi: "शारीरिक रूप से दिव्यांग व्यक्तियों को कृत्रिम अंग (Prosthesis), सहायक उपकरण तथा पुनर्वास सेवाएँ प्रदान कर उन्हें आत्मनिर्भर, स्वावलंबी और सम्मानपूर्ण जीवन जीने हेतु सक्षम बनाना। साथ ही चिकित्सा, परामर्श, कौशल विकास एवं समाज में समावेशन के दृष्टिकोण के माध्यम से दिव्यांगजनों के समग्र विकास हेतु सहयोग करना।",
      english: "Providing prosthetic limbs, assistive devices, and rehabilitation services to physically disabled individuals to enable them to live independent, self-reliant, and dignified lives. Also supporting the overall development of persons with disabilities through medical care, counseling, skill development, and social inclusion approaches."
    },
    {
      hindi: "शारीरिक, मानसिक और सामाजिक रूप से प्रभावित व्यक्तियों को पुनर्वास, परामर्श, चिकित्सा और योग आधारित उपचार के माध्यम से लाभ प्रदान कर उनके गरिमामय जीवन जीने हेतु सशक्त करना। वृद्धों, युवाओं, ग्रामीण समुदायों और परिवारों को जागरूकता कार्यक्रमों के माध्यम से सशक्त बनाना।",
      english: "Empowering physically, mentally, and socially affected individuals to live dignified lives through rehabilitation, counseling, medical treatment, and yoga-based therapies. Empowering the elderly, youth, rural communities, and families through awareness programs."
    },
    {
      hindi: "स्थानीय समुदायों से भोजन और आवश्यक वस्तुएँ एकत्र कर उन्हें जरूरतमंदों तक पहुँचाना। साथ ही, सर्दियों में कंबल और अन्य आवश्यक सामग्री का वितरण कर गरीबों और जरूरतमंदों को गरिमामय जीवन प्रदान करना।",
      english: "Collecting food and essential items from local communities and distributing them to the needy. Also providing blankets and other essential materials during winters to enable the poor and needy to live dignified lives."
    },
    {
      hindi: "बीमार, बेसहारा और गरीब लोगों को कपड़े, भोजन, दवाइयाँ और अन्य मानवीय सहायता पहुँचाना। अस्पतालों में भर्ती बच्चों, वृद्ध लोगों और बेसहारा आपदा पीड़ितों की सहायता प्रदान करना।",
      english: "Providing clothes, food, medicines, and other humanitarian aid to the sick, helpless, and poor people. Assisting hospitalized children, elderly persons, and helpless disaster victims."
    },
    {
      hindi: "निःशुल्क स्वास्थ्य जाँच शिविर एवं जाँच केंद्र की स्थापना करना। निःशुल्क दवा वितरण एवं औषधि केंद्र की स्थापना करना। प्राकृतिक चिकित्सा एवं योग केंद्र की स्थापना, टेलीमेडिसिन द्वारा चिकित्सा सेवाओं का सुदृढ़ीकरण करना।",
      english: "Establishing free health check-up camps and check-up centers. Setting up free medicine distribution and dispensary centers. Establishing naturopathy and yoga centers, and strengthening medical services through telemedicine."
    },
    {
      hindi: "अधिकृत एवं सरकारी अस्पतालों में रोगियों को चिकित्सा सहायता प्रदान करना। गरीब एवं वंचित वर्गों के मरीजों को उपचार, दवाइयाँ, सरकारी योजनाओं, स्वास्थ्य बीमा और सामाजिक सहायता के माध्यम से उनके इलाज की प्रक्रिया को सरल बनाना तथा उन्हें गरिमामय, स्वस्थ और सुरक्षित जीवन जीने हेतु समर्थ बनाना।",
      english: "Providing medical assistance to patients in authorized and government hospitals. Simplifying the treatment process for poor and deprived patients through treatment, medicines, government schemes, health insurance, and social assistance, enabling them to live dignified, healthy, and secure lives."
    },
    {
      hindi: "निःशुल्क भोजन एवं वस्त्र वितरण कार्य करना तथा गरीबों एवं भूखों को भोजन के लिए हर संभव प्रयास करना।",
      english: "Conducting free food and clothing distribution work and making every possible effort to provide food to the poor and hungry."
    },
    {
      hindi: "आपदा एवं प्राकृतिक आपदाओं के दौरान राहत और बचाव का अनुगमन, सहायता प्रदान करना और सामुदायिक भागीदारी के माध्यम से राहत कार्य करना।",
      english: "Monitoring and providing relief and rescue assistance during disasters and natural calamities, and carrying out relief work through community participation."
    },
    {
      hindi: "सांस्कृतिक ज्ञान को आधुनिक विज्ञान से जोड़ते हुए स्वास्थ्य सुधार, ग्रामीण आजीविका सशक्तिकरण, जैव विविधता संरक्षण, और समग्र एवं प्राकृतिक जीवनशैली को प्रोत्साहन देना।",
      english: "Promoting health improvement, rural livelihood empowerment, biodiversity conservation, and an overall natural lifestyle by connecting cultural knowledge with modern science."
    },
    {
      hindi: "अस्पताल, चिकित्सालय, मेडिकल कॉलेज, डेंटल कॉलेज, आयुर्वेदिक, होम्योपैथिक, यूनानी, नेचुरोपैथी आदि चिकित्सा पद्धतियों के संस्थान एवं अनुसंधान केंद्र की स्थापना करना।",
      english: "Establishing hospitals, medical colleges, dental colleges, institutions, and research centers in various medical systems such as Ayurvedic, Homeopathic, Unani, Naturopathy, etc."
    }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(to bottom, rgba(255, 253, 245, 0.98), rgba(255, 245, 220, 0.95), rgba(255, 235, 180, 0.70)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        position: "relative",
        overflowX: "hidden",
        fontFamily: "'Georgia', serif",
        color: "#3c2a00",
      }}
    >
      {/* Floating Divine Elements */}
      <div style={floatingDeco(5, 10, -30, 50, 32, 0)}>🌸</div>
      <div style={floatingDeco(85, 15, 40, -60, 28, 3)}>🪔</div>
      <div style={floatingDeco(10, 80, -50, 70, 36, 6)}>🕉️</div>
      <div style={floatingDeco(90, 85, 60, -40, 24, 9)}>🌺</div>

      {/* Hero Section */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "clamp(60px, 10vw, 100px) 20px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "clamp(100px, 15vw, 180px)",
            color: "#d2691e",
            textShadow: "0 0 30px rgba(255,215,0,0.5)",
            animation: "float 6s infinite ease-in-out",
          }}
        >
          🕉️
        </div>

        <h1
          style={{
            fontSize: "clamp(40px, 8vw, 85px)",
            fontWeight: "900",
            background: "linear-gradient(90deg, #b8860b, #e67e22, #c2410c)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "10px",
          }}
        >
          KESHAVOPADESH TRUST
        </h1>

        <h2
          style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            color: "#8b4513",
            marginBottom: "40px",
          }}
        >
          केशवोपदेश ट्रस्ट
        </h2>

        {/* Founder Image Section */}
        <div style={{ margin: "40px 0", textAlign: "center" }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <img
              src="/Image/t1.jpeg" 
              alt="Founder"
              style={{
                width: "clamp(200px, 30vw, 350px)",
                height: "clamp(200px, 30vw, 350px)",
                borderRadius: "50%",
                objectFit: "cover",
                border: "10px solid #fffdf5",
                boxShadow: "0 20px 50px rgba(0,0,0,0.15), 0 0 0 5px rgba(212,160,23,0.3)",
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '10px',
              right: '10px',
              background: '#e67e22',
              color: '#fff',
              padding: '8px 15px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>संस्थापक</div>
          </div>
        </div>

        {/* Welcome Text */}
        <div
          style={{
            maxWidth: "900px",
            background: "rgba(255, 255, 255, 0.6)",
            padding: "30px",
            borderRadius: "20px",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(212,160,23,0.2)",
            marginBottom: "60px"
          }}
        >
           <p style={{ fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: "1.8", color: "#5c4033" }}>
            श्रीहरि विष्णु की अनंत कृपा और भगवान केशव के पावन उपदेशों से प्रेरित होकर हमारा ट्रस्ट मानवता, धर्म और प्रकृति के संरक्षण के लिए समर्पित है। 
            <br/><i>"सेवा ही परमो धर्म:"</i>
          </p>
        </div>

        {/* Objectives List */}
        <div
          style={{
            maxWidth: "1100px",
            textAlign: "left",
            background: "rgba(255, 255, 255, 0.4)",
            padding: "clamp(20px, 5vw, 50px)",
            borderRadius: "30px",
            boxShadow: "0 10px 30px rgba(139,69,19,0.05)"
          }}
        >
          <h3 style={{
            fontSize: "clamp(30px, 4vw, 45px)",
            color: "#c2410c",
            textAlign: "center",
            marginBottom: "40px",
            borderBottom: "2px solid #ffcc00",
            paddingBottom: "10px",
            display: "inline-block",
            width: "100%"
          }}>
            हमारे उद्देश्य (Our Objectives)
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
            {objectives.map((obj, index) => (
              <div 
                key={index} 
                style={{
                  padding: "20px",
                  borderLeft: "4px solid #e67e22",
                  background: "rgba(255, 255, 255, 0.5)",
                  borderRadius: "0 15px 15px 0",
                  transition: "transform 0.3s ease"
                }}
              >
                <div style={{ display: "flex", gap: "15px" }}>
                  <span style={{ 
                    fontWeight: "bold", 
                    color: "#b8860b", 
                    fontSize: "20px",
                    minWidth: "30px" 
                  }}>{index + 1}.</span>
                  <div>
                    <p style={{ fontSize: "19px", fontWeight: "600", color: "#3c2a00", marginBottom: "8px", lineHeight: "1.6" }}>
                      {obj.hindi}
                    </p>
                    <p style={{ fontSize: "16px", color: "#6b4e31", fontStyle: "italic", lineHeight: "1.5" }}>
                      {obj.english}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Buttons */}
        <div style={{ marginTop: "80px", display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
          <button style={btnStyle(true)}>अभी दान करें (Donate)</button>
          <button style={btnStyle(false)}>हमसे जुड़ें (Join Us)</button>
        </div>

        <p style={{ marginTop: "60px", opacity: 0.7, fontSize: "14px" }}>
          © 2026 KESHAVOPADESH TRUST. All Rights Reserved. | जय श्रीहरि
        </p>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
}

// Helper Styles
const floatingDeco = (left, top, x, y, size, delay) => ({
  position: "absolute",
  left: `${left}%`,
  top: `${top}%`,
  fontSize: `${size}px`,
  opacity: 0.5,
  animation: `float ${8 + delay}s infinite ease-in-out`,
  zIndex: 1,
  pointerEvents: "none",
});

const btnStyle = (primary) => ({
  padding: "15px 40px",
  fontSize: "20px",
  fontWeight: "bold",
  borderRadius: "50px",
  cursor: "pointer",
  border: primary ? "none" : "2px solid #e67e22",
  background: primary ? "linear-gradient(45deg, #ffaa00, #e67e22)" : "transparent",
  color: primary ? "#fff" : "#e67e22",
  boxShadow: primary ? "0 10px 20px rgba(230,126,34,0.3)" : "none",
  transition: "all 0.3s ease",
});

export default Home;
