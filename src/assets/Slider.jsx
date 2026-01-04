// import React, { useState } from "react";
// import Men_Page from "../Images"
// import Women_Page from './Components/Women_PAg.png'
// import Kids_Page from './Components/Kids_Page.png'
// // import StudioImg from "./Studio_Page.png";

// function Slider() {
//   const [hoverImage, setHoverImage] = useState(null);

//   return (
//     <div>
//       {/* NAVBAR */}
//       <nav className="flex space-x-10 px-6 py-4 border-b" onMouseLeave={() => setHoverImage(null)}  // hide when mouse leaves navbar
//       >
//         <span className="cursor-pointer font-semibold" onMouseEnter={() => setHoverImage(Men_Page)}>Men</span>

//         <span
//           className="cursor-pointer font-semibold"
//           onMouseEnter={() => setHoverImage(Women_Page)}
//         >
//           Women
//         </span>

//         <span
//           className="cursor-pointer font-semibold"
//           onMouseEnter={() => setHoverImage(Kids_Page)}
//         >
//           Kids
//         </span>

//         {/* <span
//           className="cursor-pointer font-semibold"
//           onMouseEnter={() => setHoverImage(StudioImg)}
//         >
//           Studio
//         </span> */}
//       </nav>

//       {/* HOVER IMAGE SECTION */}
//       {hoverImage && (
//         <div className="w-full">
//           <img src={hoverImage} alt="Preview" className="w-full" />
//         </div>
//       )}
//     </div>
//   );
// }

// export default Slider;