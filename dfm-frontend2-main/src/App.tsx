

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MusicProvider } from "./contexts/MusicContext";
import Dashboard from "./pages/Dashboard";
import MusicDetail from "./pages/MusicDetail";
import Search from "./pages/Search";
import Vaults from "./pages/Vaults";
import ListenerProfile from "./pages/profile/ListenerProfile";
import CreatorProfile from "./pages/profile/CreatorProfile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Governance from "./pages/Governance";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <MusicProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/music/:id" element={<MusicDetail />} />
            <Route path="/search" element={<Search />} />
            <Route path="/vaults/:userId" element={<Vaults />} />
            <Route path="/listenerprofile/:listenerId" element={<ListenerProfile />} />

            <Route path="/creatorprofile/:creatorId" element={<CreatorProfile />} />
            <Route path="/governance" element={<Governance />} />
            <Route path="/settings" element={<Settings />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </MusicProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;



// import { useState } from "react";
// import ReactWebcamCapture from "./pages/Webcam";

// const App: React.FC = () => {
//   const [capturedImage, setCapturedImage] = useState<string | null>(null);

//   const handleRetake = () => {
//     setCapturedImage(null);
//   };

//   const handleUpload = async () => {
//     if (!capturedImage) return;
//     try {
//       // Convert base64 to blob
//       const res = await fetch(capturedImage);
//       const blob = await res.blob();

//       const formData = new FormData();
//       formData.append("photo", blob, "capture.jpg");

//       // Example upload endpoint
//       const response = await fetch("/api/upload", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) throw new Error("Upload failed");
//       alert("Photo uploaded successfully!");
//     } catch (err) {
//       console.error(err);
//       alert((err as Error).message);
//     }
//   };

//   return (
//     <div className="p-8">
//       <h1 className="text-3xl font-bold mb-4">Webcam Feature</h1>
//       <div>
//         {!capturedImage ? (
//           <ReactWebcamCapture setCapturedImage={setCapturedImage} />
//         ) : (
//           <div className="space-y-4">
//             <img
//               src={capturedImage}
//               alt="Captured"
//               className="rounded shadow-md mt-4 max-w-full"
//             />
//             <div className="flex space-x-4">
//               <button
//                 onClick={handleRetake}
//                 className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
//               >
//                 Retake
//               </button>
//               <button
//                 onClick={handleUpload}
//                 className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
//               >
//                 Upload
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default App;












// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// const AudioPlayer = () => {
//   const [songs, setSongs] = useState([]);

//   useEffect(() => {
//     const fetchSongs = async () => {
//       try {
//         const response = await axios.get('http://localhost:3000/api/songs');
//         setSongs(response.data);
//         console.log(response)
//       } catch (err) {
//         console.error('Error fetching songs:', err);
//       }
//     };

//     fetchSongs();
//   }, []);

      // .then((res) => {
      //   if (!res.ok) {
      //     throw new Error('Failed to fetch songs');
      //   }
      //   // return res.json();
      // })
      // .then((data) => setSongs(data))
      // .catch((err) => console.error('Error fetching songs:', err));
  // }, []);


//   return (
//     <div>
//       <h2>Stream Audio from Backend</h2>
//       {songs.map((song) => (
//         <div key={song.id}>
//           <h3>{song.title}</h3>
//           <audio controls>
//             <source src={song.url} type="audio/mpeg" />
//             Your browser does not support the audio element.
//           </audio>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AudioPlayer;

