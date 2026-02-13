
// import { useState } from "react";

// function Gallery() {
//   const [selected, setSelected] = useState(null);

//   const images = [
//     "/Image/t1.jpeg",
//     "/Image/t2.jpeg",
//     "/Image/t3.jpeg",
//     "/Image/t4.jpeg",
//     "/Image/t5.jpeg",
//     "/Image/t6.jpeg",
//     "/Image/t7.jpeg",
//     "/Image/t8.jpeg",
//     "/Image/t9.jpeg",
//     "/Image/t10.jpeg",
//     "/Image/t11.jpeg",
//     "/Image/t12.jpeg",
//     "/Image/t13.jpeg",
//     "/Image/t14.jpeg",
//     "/Image/t15.jpeg",
//     "/Image/t16.jpeg",
//     "/Image/t17.jpeg",
//     "/Image/t18.jpeg",
//     "/Image/t19.jpeg",
//     "/Image/t20.jpeg",
//     "/Image/t21.jpeg",
//     "/Image/t22.jpeg",
//   ];

//   return (
//     <div
//       className="container"
//       style={{
//         padding: "40px 20px",
//         maxWidth: "1400px",
//         margin: "0 auto",
//         background: "linear-gradient(135deg, #fffaf0 0%, #fff8e1 100%)",
//         minHeight: "100vh",
//       }}
//     >
//       <h2
//         style={{
//           textAlign: "center",
//           fontSize: "clamp(2rem, 5vw, 3.5rem)",
//           color: "#c2410c",
//           marginBottom: "50px",
//           fontWeight: "bold",
//           textShadow: "1px 1px 4px rgba(0,0,0,0.15)",
//         }}
//       >
//         Temple Events | Bhandara | Seva Work | Pooja
//       </h2>

//       <div
//         className="grid"
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
//           gap: "24px",
//         }}
//       >
//         {images.map((img, index) => (
//           <div
//             key={index}
//             style={{
//               overflow: "hidden",
//               borderRadius: "14px",
//               boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
//               cursor: "pointer",
//               transition: "transform 0.35s ease, box-shadow 0.35s ease",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "scale(1.05)";
//               e.currentTarget.style.boxShadow = "0 15px 40px rgba(201,65,12,0.35)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "scale(1)";
//               e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
//             }}
//           >
//             <img
//               src={img}
//               alt={`Temple & Seva event ${index + 1}`}
//               onClick={() => setSelected(img)}
//               style={{
//                 width: "100%",
//                 height: "auto",
//                 display: "block",
//                 objectFit: "conatain",
//                 aspectRatio: "4/3",
//                 transition: "transform 0.4s ease",
//               }}
//               loading="lazy"
//             />
//           </div>
//         ))}
//       </div>

//       {/* Fullscreen Modal */}
//       {selected && (
//         <div
//           style={{
//             position: "fixed",
//             inset: 0,
//             background: "rgba(0,0,0,0.94)",
//             zIndex: 2000,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             backdropFilter: "blur(10px)",
//           }}
//           onClick={() => setSelected(null)}
//         >
//           <img
//             src={selected}
//             alt="Enlarged view"
//             style={{
//               maxWidth: "92%",
//               maxHeight: "92vh",
//               borderRadius: "16px",
//               boxShadow: "0 25px 70px rgba(0,0,0,0.9)",
//               objectFit: "contain",
//             }}
//           />
//           <button
//             onClick={() => setSelected(null)}
//             style={{
//               position: "absolute",
//               top: "25px",
//               right: "35px",
//               background: "rgba(255,255,255,0.15)",
//               color: "white",
//               border: "none",
//               borderRadius: "50%",
//               width: "55px",
//               height: "55px",
//               fontSize: "32px",
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               backdropFilter: "blur(6px)",
//               transition: "background 0.3s",
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.3)")}
//             onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
//           >
//             ×
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Gallery;

import { useState } from "react";

function Gallery() {
  const [selected, setSelected] = useState(null);

  const images = [
    "/Image/t1.jpeg",
    "/Image/t2.jpeg",
    "/Image/t3.jpeg",
    "/Image/t4.jpeg",
    "/Image/t5.jpeg",
    "/Image/t6.jpeg",
    "/Image/t7.jpeg",
    "/Image/t8.jpeg",
    "/Image/t9.jpeg",
    "/Image/t10.jpeg",
    "/Image/t11.jpeg",
    "/Image/t12.jpeg",
    "/Image/t13.jpeg",
    "/Image/t14.jpeg",
    "/Image/t15.jpeg",
    "/Image/t16.jpeg",
    "/Image/t17.jpeg",
    "/Image/t18.jpeg",
    "/Image/t19.jpeg",
    "/Image/t20.jpeg",
    "/Image/t21.jpeg",
    "/Image/t22.jpeg",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fffdf9 0%, #fff5eb 50%, #ffebd6 100%)",
        padding: "70px 15px 100px",
      }}
    >
      <div style={{ maxWidth: "1520px", margin: "0 auto" }}>
        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            fontSize: "clamp(2.8rem, 7vw, 5rem)",
            fontWeight: "900",
            marginBottom: "15px",
            background: "linear-gradient(90deg, #ff9933, #ff6600, #cc5200)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 6px 25px rgba(255, 153, 51, 0.4)",
            letterSpacing: "1.5px",
          }}
        >
          श्रीहरि की कृपा दर्शन
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: "1.35rem",
            color: "#444",
            marginBottom: "60px",
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto",
            lineHeight: "1.7",
            fontStyle: "italic",
          }}
        >
          भंडारा • सेवा कार्य • मंदिर पूजा • कीर्तन • श्रीहरि दर्शन  
          <br />
          <strong style={{ color: "#ff6600" }}>आपके दान से साकार हुआ हर पवित्र क्षण</strong>
        </p>

        {/* Grid - Mobile pe 1 column, desktop pe 3-4 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "32px",
            "@media (max-width: 768px)": {
              gridTemplateColumns: "1fr", // Mobile pe sirf 1 image per row
              gap: "40px",
            },
          }}
        >
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelected(img)}
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "20px",
                border: "4px solid #ff9933",
                boxShadow: "0 15px 45px rgba(255, 153, 51, 0.25)",
                cursor: "pointer",
                transition: "all 0.5s ease",
                background: "white",
                aspectRatio: "4/3",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 25px 70px rgba(255, 102, 0, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 15px 45px rgba(255, 153, 51, 0.25)";
              }}
            >
              <img
                src={img}
                alt={`श्रीहरि सेवा ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",      // ← yeh fix kiya - image poori dikhegi, crop nahi hogi
                  background: "#fffaf0",     // light background taaki white space acha lage
                  padding: "10px",           // thoda space andar se
                  boxSizing: "border-box",
                }}
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to bottom, transparent 50%, rgba(255, 102, 0, 0.8))",
                  opacity: 0,
                  transition: "opacity 0.5s ease",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  paddingBottom: "25px",
                  color: "white",
                  fontSize: "1.4rem",
                  fontWeight: "700",
                  textShadow: "1px 1px 6px black",
                }}
                className="overlay-hover"
              >
                श्रीहरि दर्शन देखें
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selected && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.94)",
              zIndex: 2000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(14px)",
              padding: "20px",
            }}
            onClick={() => setSelected(null)}
          >
            <div
              style={{
                position: "relative",
                maxWidth: "96vw",
                maxHeight: "94vh",
                borderRadius: "24px",
                overflow: "hidden",
                border: "6px solid #ff9933",
                boxShadow: "0 40px 100px rgba(255, 153, 51, 0.75)",
              }}
            >
              <img
                src={selected}
                alt="श्रीहरि की कृपा का दृश्य"
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "90vh",
                  objectFit: "contain",
                }}
              />
            </div>

            <button
              onClick={() => setSelected(null)}
              style={{
                position: "absolute",
                top: "30px",
                right: "40px",
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #ff9933, #ff6600)",
                color: "white",
                fontSize: "42px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 10px 30px rgba(255, 102, 0, 0.7)",
                transition: "all 0.35s ease",
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.15)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Inline hover style */}
      <style jsx>{`
        .overlay-hover {
          opacity: 0;
        }
        div:hover .overlay-hover {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}

export default Gallery;