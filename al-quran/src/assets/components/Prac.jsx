// const Navbar = () => {
//   return (
//     <>
//     <div className="bg-white px-10 py-4 flex justify-between items-center shadow-sm">
      
//       {/* Logo */}
//       <div className="flex items-center gap-2">
//         <div className="text-green-700 font-bold text-xl">AL-Saddiyan Nafeesa</div>
//       </div>

//       {/* Menu */}
//       <ul className="flex gap-8 text-gray-700 font-medium">
//         <li className="text-yellow-500">Home</li>
//         <li>About Us</li>
//         <li>Courses</li>
//         <li>Our Teachers</li>
//         <li>Fee Structure</li>
//         <li>Contact Us</li>
//       </ul>

//       {/* Button */}
//       <button className="bg-yellow-400 px-6 py-2 rounded-lg font-semibold">
//         Free Trial
//       </button>
//     </div>
//     </>
//   );
// };

// export default Navbar;

// import React from 'react';
// import { motion } from "framer-motion";

// export default function Navbar({ onAboutClick }) {
//   return (
//     <nav className="bg-white border-b p-4">
//       <div className="max-w-7xl mx-auto flex justify-between items-center">
//         <h1 className="text-[#60639f] font-bold text-xl">Institute</h1>
        
//         <ul className="flex gap-6">
//           <li className="cursor-pointer hover:text-[#6bc4a8]">Home</li>
          
//           {/* 3. Click par function call hoga */}
//           <li 
//             onClick={onAboutClick} 
//             className="cursor-pointer hover:text-[#6bc4a8] font-bold"
//           >
//             About Us
//           </li>
//         </ul>
        
//         <button className="bg-[#6bc4a8] text-white px-4 py-2 rounded">
//           Contact
//         </button>
//       </div>
//     </nav>
//   );
// };

// // export default function Navbar() {
// //   return (
// export default function Navbar({ onAboutClick }) { // Ensure this bracket is open
//   return (
//     <motion.nav 
//       initial={{ y: -60, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       className="bg-white border-b border-gray-100 sticky top-0 z-50"
//     >
//       {/* Content goes here */}
//     </motion.nav>
//   ); // Ensure this bracket is closed
// };
//     <motion.nav 
//       initial={{ y: -60, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       className="bg-white border-b border-gray-100 sticky top-0 z-50"
//     >
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

//         {/* Logo */}
//         <h1 className="text-xl font-bold text-[#6bc4a8]">
//           AL Sayyida Nafeesa
//           <span className="text-[#6bc4a8] ml-1">Institute</span>
//         </h1>

//         {/* Navigation Links */}
//         <ul className="hidden md:flex gap-10 text-sm font-semibold text-gray-600">
//           <li className="hover:text-[#6bc4a8] cursor-pointer transition-colors">
//             Home
//           </li>
//           <li className="hover:text-[#6bc4a8] cursor-pointer transition-colors">
//             About
//           </li>
//           <li className="hover:text-[#6bc4a8] cursor-pointer transition-colors">
//             Programs
//           </li>
//         </ul>

//         {/* Contact Us Button */}
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className="bg-[#6bc4a8] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all"
//         >
//           Contact Us
//         </motion.button>

//       </div>
//     </motion.nav>
//   );
// // }


// import React from 'react';
// import { motion } from "framer-motion";

// export default function Navbar({ onAboutClick, onHomeClick, onContactClick }) {
//   return (
//     <motion.nav 
//       initial={{ y: -60, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       className="bg-white border-b border-gray-100 sticky top-0 z-50"
//     >
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

//         {/* Logo */}
//         <h1 className="text-xl font-bold text-[#6bc4a8]">
//           AL Sayyida Nafeesa
//           <span className="text-[#6bc4a8] ml-1">Institute</span>
//         </h1>

//         {/* Navigation Links */}
//         <ul className="hidden md:flex gap-10 text-sm font-semibold text-gray-600">
          
//           {/* Home Link */}
//           <li 
//             onClick={onHomeClick} 
//             className="hover:text-[#6bc4a8] cursor-pointer transition-colors"
//           >
//             Home
//           </li>

//           {/* About Us Link */}
//           <li 
//             onClick={onAboutClick} 
//             className="hover:text-[#6bc4a8] cursor-pointer transition-colors font-bold"
//           >
//             About Us
//           </li>
          
//           {/* Programs Link */}
//           <li className="hover:text-[#6bc4a8] cursor-pointer transition-colors font-bold">
//             Programs
//           </li>
//         </ul>

//         {/* Contact Us Button */}
//         <motion.button
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={onContactClick} 
//           className="bg-[#6bc4a8] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all"
//         > 
//           Contact Us
//         </motion.button>

//       </div>
//     </motion.nav>
//   );
// }