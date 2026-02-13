


// import { Link } from "react-router-dom";
// import logo1 from "../../Image/t11.jpeg"; // अपने logo का सही path डालो

// function Navbar() {
//   return (
//     <nav
//       style={{
//         backgroundColor: "#fff8e1", // हल्का केसरिया/पीला temple feel
//         padding: "12px 0",
//         boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
//         position: "sticky",
//         top: 0,
//         zIndex: 1000,
//       }}
//     >
//       <div
//         style={{
//           maxWidth: "1300px",
//           margin: "0 auto",
//           padding: "0 20px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         {/* Left side - Logo */}
//         <Link
//           to="/"
//           style={{
//             display: "flex",
//             alignItems: "center",
//             textDecoration: "none",
//           }}
//         >
//           <img
//             src={logo1} // public/images/t11.jpeg में रखो
//             alt="Keshavopadesh Trust Logo"
//             style={{
//               height: "60px",
//               width: "auto",
//               maxWidth: "180px",
//               objectFit: "contain",
//               marginRight: "15px",
//             }}
//           />
//           {/* Logo के साथ text चाहो तो uncomment कर दो */}
//           {/* <span style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#c62828" }}>
//             Keshavopadesh Trust
//           </span> */}
//         </Link>

//         {/* Right side - All Links */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "28px",
//           }}
//         >
//           <Link
//             to="/"
//             style={{
//               textDecoration: "none",
//               color: "#333",
//               fontSize: "1.1rem",
//               fontWeight: "500",
//               transition: "color 0.3s ease",
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.color = "#d32f2f"}
//             onMouseLeave={(e) => e.currentTarget.style.color = "#333"}
//           >
//             Home
//           </Link>

//           <Link
//             to="/about"
//             style={{
//               textDecoration: "none",
//               color: "#333",
//               fontSize: "1.1rem",
//               fontWeight: "500",
//               transition: "color 0.3s ease",
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.color = "#d32f2f"}
//             onMouseLeave={(e) => e.currentTarget.style.color = "#333"}
//           >
//             About Us
//           </Link>

//           <Link
//             to="/projects"
//             style={{
//               textDecoration: "none",
//               color: "#333",
//               fontSize: "1.1rem",
//               fontWeight: "500",
//               transition: "color 0.3s ease",
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.color = "#d32f2f"}
//             onMouseLeave={(e) => e.currentTarget.style.color = "#333"}
//           >
//             Projects
//           </Link>

//           <Link
//             to="/gallery"
//             style={{
//               textDecoration: "none",
//               color: "#333",
//               fontSize: "1.1rem",
//               fontWeight: "500",
//               transition: "color 0.3s ease",
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.color = "#d32f2f"}
//             onMouseLeave={(e) => e.currentTarget.style.color = "#333"}
//           >
//             Gallery
//           </Link>

//           <Link
//             to="/donate"
//             style={{
//               textDecoration: "none",
//               color: "white",
//               backgroundColor: "#d32f2f",
//               fontSize: "1.1rem",
//               fontWeight: "bold",
//               padding: "10px 20px",
//               borderRadius: "8px",
//               transition: "background-color 0.3s ease",
//             }}
//             onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#b71c1c"}
//             onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#d32f2f"}
//           >
//             Donate Now
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



import { Link } from "react-router-dom";
import logo1 from "../../Image/t11.jpeg"; // अपना logo path confirm kar lena

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#fff8e1", // हल्का केसरिया background
        padding: "12px 0",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderBottom: "2px solid #f97316", // subtle saffron border
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap", // mobile pe wrap ho
        }}
      >
        {/* Logo - Left */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <img
            src={logo1}
            alt="Keshavopadesh Trust Logo"
            style={{
              height: "65px",
              width: "auto",
              maxWidth: "200px",
              objectFit: "contain",
              marginRight: "15px",
              borderRadius: "50%", // circular feel optional
              boxShadow: "0 4px 15px rgba(249,115,22,0.3)",
            }}
          />
          {/* Text logo optional */}
          {/* <span style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#c2410c" }}>
            केशवोपदेश ट्रस्ट
          </span> */}
        </Link>

        {/* Links + Donate Button - Right */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "30px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Link
            to="/"
            className="nav-link"
            style={{
              textDecoration: "none",
              color: "#333",
              fontSize: "1.1rem",
              fontWeight: "500",
              transition: "color 0.3s ease, transform 0.2s",
            }}
          >
            Home
          </Link>

          <Link
            to="/about"
            className="nav-link"
            style={{
              textDecoration: "none",
              color: "#333",
              fontSize: "1.1rem",
              fontWeight: "500",
              transition: "color 0.3s ease, transform 0.2s",
            }}
          >
            About Us
          </Link>

          <Link
            to="/projects"
            className="nav-link"
            style={{
              textDecoration: "none",
              color: "#333",
              fontSize: "1.1rem",
              fontWeight: "500",
              transition: "color 0.3s ease, transform 0.2s",
            }}
          >
            Projects
          </Link>

          <Link
            to="/gallery"
            className="nav-link"
            style={{
              textDecoration: "none",
              color: "#333",
              fontSize: "1.1rem",
              fontWeight: "500",
              transition: "color 0.3s ease, transform 0.2s",
            }}
          >
            Gallery
          </Link>

          {/* Donate Now - Pagla level attractive */}
          <Link
            to="/donate"
            style={{
              textDecoration: "none",
              color: "white",
              fontSize: "1.2rem",
              fontWeight: "bold",
              padding: "12px 32px",
              borderRadius: "50px", // pill shape for modern look
              background: "linear-gradient(135deg, #f97316, #ea580c, #c2410c)", // saffron-orange-red gradient
              boxShadow: "0 8px 25px rgba(249,115,22,0.5), 0 0 0 4px rgba(249,115,22,0.2)",
              transition: "all 0.4s ease",
              animation: "pulse 2s infinite", // glowing pulse
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.12) translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 15px 40px rgba(249,115,22,0.7), 0 0 0 8px rgba(249,115,22,0.3)";
              e.currentTarget.style.background = "linear-gradient(135deg, #ea580c, #f97316, #c2410c)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1) translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(249,115,22,0.5), 0 0 0 4px rgba(249,115,22,0.2)";
              e.currentTarget.style.background = "linear-gradient(135deg, #f97316, #ea580c, #c2410c)";
            }}
          >
            Donate Now
          </Link>
        </div>
      </div>

      {/* Global animation for pulse effect */}
      <style jsx global>{`
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(249,115,22,0.6);
          }
          70% {
            box-shadow: 0 0 0 15px rgba(249,115,22,0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(249,115,22,0);
          }
        }
        .nav-link:hover {
          color: #d32f2f !important;
          transform: translateY(-2px);
        }
      `}</style>
    </nav>
  );
}

export default Navbar;