import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mic, Upload, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import axios from "axios";
import ReactWebcamCapture from "./Webcam";

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"role" | "user" | "creator">("role");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [govtIdFile, setGovtIdFile] = useState<File | null>(null);
  const [livePhoto, setLivePhoto] = useState<File | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleRoleSelect = (role: "user" | "creator") => {
    setStep(role);
  };

  const handleGovIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setGovtIdFile(e.target.files[0]);
    }
  };

  const dataURLtoFile = (dataurl: string, filename: string): File => {
    const arr = dataurl.split(",");
    const mimeMatch = arr[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : "image/jpeg";
    const bstr = atob(arr[1]);
    const u8arr = new Uint8Array(bstr.length);
    for (let i = 0; i < bstr.length; i++) {
      u8arr[i] = bstr.charCodeAt(i);
    }
    return new File([u8arr], filename, { type: mime });
  };

  const handleCapture = (imageSrc: string | null) => {
    if (imageSrc) {
      const photoFile = dataURLtoFile(imageSrc, "livePhoto.jpg");
      setLivePhoto(photoFile);
      setShowCamera(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (step === "creator") {
      if (!govtIdFile || !livePhoto) {
        alert("Please upload your government ID and take a live photo.");
        return;
      }

      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      formData.append("role", "creator");
      formData.append("govtId", govtIdFile);
      formData.append("livePhoto", livePhoto);

      try {
        setSubmitting(true);
        await axios.post("http://localhost:3000/api/auth/signup", formData);
        alert("Signup successful!");
        navigate("/dashboard");
      } catch (err: any) {
        alert("Signup failed.");
        console.error(err.response?.data || err.message);
      } finally {
        setSubmitting(false);
      }
    } else {
      try {
        setSubmitting(true);
        await axios.post("http://localhost:3000/api/auth/signup", {
          email,
          password,
          role: "user",
        });
        alert("Signup successful!");
        navigate("/login");
      } catch (err: any) {
        alert("Signup failed.");
        console.error(err.response?.data || err.message);
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="min-h-screen watercolor-secondary-bg relative overflow-hidden flex items-center justify-center p-6">
      {/* Background effects */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-radial from-yellow-400/25 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {step === "role" && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Join the Platform</h1>
              <p className="text-gray-600">Choose your role to get started</p>
            </div>

            <div className="space-y-4">
              <Card
                className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
                onClick={() => handleRoleSelect("user")}
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">I'm a User</h3>
                    <p className="text-gray-600">Listen, invest, and collect music NFTs</p>
                  </div>
                </div>
              </Card>

              <Card
                className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
                onClick={() => handleRoleSelect("creator")}
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
                    <Mic className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">I'm a Creator</h3>
                    <p className="text-gray-600">Upload, tokenize, and monetize your music</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {(step === "user" || step === "creator") && (
          <Card className="glass-panel rounded-3xl p-8 glow-golden slide-in-right">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {step === "creator" ? "Creator Signup" : "User Signup"}
              </h2>
              <p className="text-gray-600">Create your account to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Email address"
                  className="rounded-xl"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  type="password"
                  placeholder="Password"
                  className="rounded-xl"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  className="rounded-xl"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              {step === "creator" && (
                <div className="space-y-4 p-6 bg-white/20 rounded-xl">
                  <h3 className="font-semibold text-gray-800">KYC Verification</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <label className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-yellow-400 transition-colors">
                      <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Upload Government ID</p>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        hidden
                        onChange={handleGovIdChange}
                      />
                      {govtIdFile && (
                        <p className="text-xs mt-1 text-green-700">
                          ✅ {govtIdFile.name} selected
                        </p>
                      )}
                    </label>
                    <div
                      className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-yellow-400 transition-colors"
                      onClick={() => setShowCamera(true)}
                    >
                      <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Take Live Photo</p>
                    </div>
                    {livePhoto && !showCamera && (
  <p className="text-xs mt-1 text-green-700">
    ✅ Live photo captured
  </p>
)}

{showCamera && (
  <div className="mt-4">
    <ReactWebcamCapture
      setCapturedImage={handleCapture}
      renderFooter={
        <Button
          variant="destructive"
          onClick={() => setShowCamera(false)}
        >
          Cancel
        </Button>
      }
      
    />
  </div>
)}



                  </div>
                </div>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="w-full py-3 text-lg bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white glow-golden liquid-glow"
              >
                {submitting
                  ? "Submitting..."
                  : step === "creator"
                  ? "Create & Verify Account"
                  : "Create Account"}
              </Button>
            </form>

            <div className="text-center mt-6">
              <p className="text-gray-600">
                Already have an account?{" "}
                <button
                  onClick={() => navigate("/login")}
                  className="text-yellow-600 hover:text-yellow-700 font-medium"
                >
                  Login
                </button>
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Signup;







// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mic, Upload, Camera } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import ReactWebcamCapture from "./Webcam";

// const Signup = () => {
//   const navigate = useNavigate();
//   const [step, setStep] = useState<"role" | "user" | "creator">("role");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [govtIdFile, setGovtIdFile] = useState<File | null>(null);
//   const [livePhoto, setLivePhoto] = useState<File | null>(null);
//   const [showCamera, setShowCamera] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const handleRoleSelect = (role: "user" | "creator") => {
//     setStep(role);
//   };

//   const handleGovIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files?.[0]) {
//       setGovtIdFile(e.target.files[0]);
//     }
//   };

//   const dataURLtoFile = (dataurl: string, filename: string): File => {
//     const arr = dataurl.split(",");
//     const mimeMatch = arr[0].match(/:(.*?);/);
//     const mime = mimeMatch ? mimeMatch[1] : "image/jpeg";
//     const bstr = atob(arr[1]);
//     const u8arr = new Uint8Array(bstr.length);
//     for (let i = 0; i < bstr.length; i++) {
//       u8arr[i] = bstr.charCodeAt(i);
//     }
//     return new File([u8arr], filename, { type: mime });
//   };

//   const handleCapture = (imageSrc: string | null) => {
//     if (imageSrc) {
//       const photoFile = dataURLtoFile(imageSrc, "livePhoto.jpg");
//       setLivePhoto(photoFile);
//       setShowCamera(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       alert("Passwords do not match.");
//       return;
//     }

//     if (step === "creator") {
//       if (!govtIdFile || !livePhoto) {
//         alert("Please upload your government ID and take a live photo.");
//         return;
//       }

//       const formData = new FormData();
//       formData.append("email", email);
//       formData.append("password", password);
//       formData.append("role", "creator");
//       formData.append("govtId", govtIdFile);
//       formData.append("livePhoto", livePhoto);

//       try {
//         setSubmitting(true);
//         await axios.post("http://localhost:3000/api/auth/signup", formData);
//         alert("Signup successful!");
//         navigate("/dashboard");
//       } catch (err: any) {
//         alert("Signup failed.");
//         console.error(err.response?.data || err.message);
//       } finally {
//         setSubmitting(false);
//       }
//     } else {
//       // Just navigate for "user" role (you can implement user signup logic if needed)
//       navigate("/dashboard");
//     }
//   };

//   return (
//     <div className="min-h-screen watercolor-secondary-bg relative overflow-hidden flex items-center justify-center p-6">
//       {/* Background effects */}
//       <div className="fixed inset-0 opacity-20">
//         <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-radial from-yellow-400/25 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="relative z-10 w-full max-w-md">
//         {step === "role" && (
//           <div className="space-y-6">
//             <div className="text-center mb-8">
//               <h1 className="text-3xl font-bold text-gray-800 mb-2">Join the Platform</h1>
//               <p className="text-gray-600">Choose your role to get started</p>
//             </div>

//             <div className="space-y-4">
//               <Card
//                 className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
//                 onClick={() => handleRoleSelect("user")}
//               >
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
//                     <User className="w-8 h-8 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-800">I'm a User</h3>
//                     <p className="text-gray-600">Listen, invest, and collect music NFTs</p>
//                   </div>
//                 </div>
//               </Card>

//               <Card
//                 className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
//                 onClick={() => handleRoleSelect("creator")}
//               >
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
//                     <Mic className="w-8 h-8 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-800">I'm a Creator</h3>
//                     <p className="text-gray-600">Upload, tokenize, and monetize your music</p>
//                   </div>
//                 </div>
//               </Card>
//             </div>
//           </div>
//         )}

//         {(step === "user" || step === "creator") && (
//           <Card className="glass-panel rounded-3xl p-8 glow-golden slide-in-right">
//             <div className="text-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">
//                 {step === "creator" ? "Creator Signup" : "User Signup"}
//               </h2>
//               <p className="text-gray-600">Create your account to get started</p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="space-y-4">
//                 <Input
//                   type="email"
//                   placeholder="Email address"
//                   className="rounded-xl"
//                   required
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />
//                 <Input
//                   type="password"
//                   placeholder="Password"
//                   className="rounded-xl"
//                   required
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//                 <Input
//                   type="password"
//                   placeholder="Confirm Password"
//                   className="rounded-xl"
//                   required
//                   value={confirmPassword}
//                   onChange={(e) => setConfirmPassword(e.target.value)}
//                 />
//               </div>

//               {step === "creator" && (
//                 <div className="space-y-4 p-6 bg-white/20 rounded-xl">
//                   <h3 className="font-semibold text-gray-800">KYC Verification</h3>
//                   <div className="grid grid-cols-1 gap-4">
//                     <label className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-yellow-400 transition-colors">
//                       <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Upload Government ID</p>
//                       <input
//                          id="govtIdUpload"
//                         type="file"
//                         accept="image/*,application/pdf"
//                         hidden
//                         onChange={handleGovIdChange}
//                       />
//                       {govtIdFile && (
//                         <p className="text-xs mt-1 text-green-700">
//                          ✅ {govtIdFile.name} selected
//                       </p>
//                 )}
//                     </label>
//                     <div
//                       className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-yellow-400 transition-colors"
//                       onClick={() => setShowCamera(true)}
//                     >
//                       <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Take Live Photo</p>
//                     </div>
//                     {showCamera && <ReactWebcamCapture setCapturedImage={handleCapture} />}
//                   </div>
//                     <Button
//                    variant="destructive"
//                     onClick={() => setShowCamera(false)}
//                 className="mt-2"
//               >
//                 Cancel
//               </Button>
//                 </div>
//               )}

//               <Button
//                 type="submit"
//                 disabled={submitting}
//                 className="w-full py-3 text-lg bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white glow-golden liquid-glow"
//               >
//                 {step === "creator" ? "Create & Verify Account" : "Create Account"}
//               </Button>
//             </form>

//             <div className="text-center mt-6">
//               <p className="text-gray-600">
//                 Already have an account?{" "}
//                 <button
//                   onClick={() => navigate("/login")}
//                   className="text-yellow-600 hover:text-yellow-700 font-medium"
//                 >
//                   Login
//                 </button>
//               </p>
//             </div>
//           </Card>
//         )}
//       </div>
//     </div>
//   );
//};

// export default Signup;






// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mic, Mail, Lock, Upload, Camera } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import ReactWebcamCapture from "./Webcam"; 


// const Signup = () => {
//   const navigate = useNavigate();
//   const [step, setStep] = useState<"role" | "user" | "creator">("role");
//   const [selectedRole, setSelectedRole] = useState<"user" | "creator" | null>(null);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [govtIdFile, setGovtIdFile] = useState<File | null>(null);
//   const [livePhoto, setLivePhoto] = useState<File | null>(null);
//   const [showCamera, setShowCamera] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const handleRoleSelect = (role: "user" | "creator") => {
//     setSelectedRole(role);
//     setStep(role);
//   };
//   const handleGovIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files?.[0]) {
//       setGovtIdFile(e.target.files[0]);
//     }
//   };

//   const dataURLtoFile = (dataurl: string, filename: string): File => {
//     const arr = dataurl.split(",");
//     const mimeMatch = arr[0].match(/:(.*?);/);
//     const mime = mimeMatch ? mimeMatch[1] : "image/jpeg";
//     const bstr = atob(arr[1]);
//     let n = bstr.length;
//     const u8arr = new Uint8Array(n);
//     while (n--) {
//       u8arr[n] = bstr.charCodeAt(n);
//     }
//     return new File([u8arr], filename, { type: mime });
//   };
//   const handleCapture = (imageSrc: string | null) => {
//     if (imageSrc) {
//       const photoFile = dataURLtoFile(imageSrc, "livePhoto.jpg");
//       setLivePhoto(photoFile);
//       setShowCamera(false);
//     }
//   };

//   const handleSignup = (e: React.FormEvent) => {
//     e.preventDefault();
//     navigate("/dashboard");
//   };
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       alert("Passwords do not match.");
//       return;
//     }
//     if (!govtIdFile || !livePhoto) {
//       alert("Please upload your government ID and capture a live photo.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("email", email);
//     formData.append("password", password);
//     formData.append("role", "creator");
//     formData.append("govtId", govtIdFile);
//     formData.append("livePhoto", livePhoto);

//     try {
//       setSubmitting(true);
//       const res = await axios.post("http://localhost:3000/api/auth/signup", formData);
//       alert("Signup successful!");
//       console.log(res.data);
//     } catch (err: any) {
//       alert("Signup failed.");
//       console.error(err.response?.data || err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };
//   return (
//     <div className="min-h-screen watercolor-secondary-bg relative overflow-hidden flex items-center justify-center p-6">
//       {/* Ambient background effects */}
//       <div className="fixed inset-0 opacity-20">
//         <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-radial from-yellow-400/25 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="relative z-10 w-full max-w-md">
//         {step === "role" && (
//           <div className="space-y-6">
//             <div className="text-center mb-8">
//               <h1 className="text-3xl font-bold text-gray-800 mb-2">Join the Platform</h1>
//               <p className="text-gray-600">Choose your role to get started</p>
//             </div>

//             <div className="space-y-4">
//               <Card 
//                 className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
//                 onClick={() => handleRoleSelect("user")}
//               >
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
//                     <User className="w-8 h-8 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-800">I'm a User</h3>
//                     <p className="text-gray-600">Listen, invest, and collect music NFTs</p>
//                   </div>
//                 </div>
//               </Card>

//               <Card 
//                 className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
//                 onClick={() => handleRoleSelect("creator")}
//               >
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
//                     <Mic className="w-8 h-8 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-800">I'm a Creator</h3>
//                     <p className="text-gray-600">Upload, tokenize, and monetize your music</p>
//                   </div>
//                 </div>
//               </Card>
//             </div>
//           </div>
//         )}

//         {(step === "user" || step === "creator") && (
//           <Card className="glass-panel rounded-3xl p-8 glow-golden slide-in-right">
//             <div className="text-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">
//                 {step === "creator" ? "Creator Signup" : "User Signup"}
//               </h2>
//               <p className="text-gray-600">Create your account to get started</p>
//             </div>

//             <form onSubmit={handleSignup} className="space-y-6">
//               <div className="space-y-4">
//                 <Input type="email" placeholder="Email address" className="rounded-xl" required />
//                 <Input type="password" placeholder="Password" className="rounded-xl" required />
//                 <Input type="password" placeholder="Confirm Password" className="rounded-xl" required />
//               </div>

//               {step === "creator" && (
//                 <div className="space-y-4 p-6 bg-white/20 rounded-xl">
//                   <h3 className="font-semibold text-gray-800">KYC Verification</h3>
//                   <div className="grid grid-cols-1 gap-4">
//                     <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors">
//                       <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Upload Government ID</p>
//                     </div>
//                     <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors">
//                       <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Take Live Photo</p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               <Button
//                 type="submit"
//                 className="w-full py-3 text-lg bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white glow-golden liquid-glow"
//               >
//                 {step === "creator" ? "Create & Verify Account" : "Create Account"}
//               </Button>
//             </form>

//             <div className="text-center mt-6">
//               <p className="text-gray-600">
//                 Already have an account?{" "}
//                 <button
//                   onClick={() => navigate("/login")}
//                   className="text-yellow-600 hover:text-yellow-700 font-medium"
//                 >
//                   Login
//                 </button>
//               </p>
//             </div>
//           </Card>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Signup;




// import { useState } from "react";
// import { Upload, Camera } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import axios from "axios";
// import ReactWebcamCapture from "./Webcam"; // Path to your Webcam component

// const Signup = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [govtIdFile, setGovtIdFile] = useState<File | null>(null);
//   const [livePhoto, setLivePhoto] = useState<File | null>(null);
//   const [showCamera, setShowCamera] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const handleGovIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files?.[0]) {
//       setGovtIdFile(e.target.files[0]);
//     }
//   };

//   const dataURLtoFile = (dataurl: string, filename: string): File => {
//     const arr = dataurl.split(",");
//     const mimeMatch = arr[0].match(/:(.*?);/);
//     const mime = mimeMatch ? mimeMatch[1] : "image/jpeg";
//     const bstr = atob(arr[1]);
//     let n = bstr.length;
//     const u8arr = new Uint8Array(n);
//     while (n--) {
//       u8arr[n] = bstr.charCodeAt(n);
//     }
//     return new File([u8arr], filename, { type: mime });
//   };

//   const handleCapture = (imageSrc: string | null) => {
//     if (imageSrc) {
//       const photoFile = dataURLtoFile(imageSrc, "livePhoto.jpg");
//       setLivePhoto(photoFile);
//       setShowCamera(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       alert("Passwords do not match.");
//       return;
//     }

//     if (!govtIdFile || !livePhoto) {
//       alert("Please upload your government ID and capture a live photo.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("email", email);
//     formData.append("password", password);
//     formData.append("role", "creator");
//     formData.append("govtId", govtIdFile);
//     formData.append("livePhoto", livePhoto);

//     try {
//       setSubmitting(true);
//       const res = await axios.post("http://localhost:3000/api/auth/signup", formData);
//       alert("Signup successful!");
//       console.log(res.data);
//     } catch (err: any) {
//       alert("Signup failed.");
//       console.error(err.response?.data || err.message);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <Card className="p-6 w-full max-w-md space-y-4 bg-white shadow-xl rounded-xl">
//         <h2 className="text-2xl font-bold text-center">Signup</h2>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <Input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//           <Input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//           <Input
//             type="password"
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//           />

//           {/* Upload Govt ID */}
//           <div>
//             <label
//               htmlFor="govtIdUpload"
//               className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors"
//             >
//               <Upload className="w-6 h-6 text-gray-400 mb-2" />
//               <p className="text-sm text-gray-600">
//                 Upload Government ID (PDF or Image)
//               </p>
//             </label>
//             <input
//               id="govtIdUpload"
//               type="file"
//               accept="image/*,.pdf"
//               onChange={handleGovIdChange}
//               className="hidden"
//             />
//             {govtIdFile && (
//               <p className="text-xs mt-1 text-green-700">
//                 ✅ {govtIdFile.name} selected
//               </p>
//             )}
//           </div>

//           {/* Capture Live Photo */}
//           <div>
//             <button
//               type="button"
//               onClick={() => setShowCamera(true)}
//               className="flex items-center justify-center w-full border border-blue-500 text-blue-500 py-2 rounded-xl hover:bg-blue-50"
//             >
//               <Camera className="mr-2 w-5 h-5" /> Capture Live Photo
//             </button>
//             {livePhoto && (
//               <p className="text-xs mt-1 text-green-700">
//                 ✅ Live photo captured
//               </p>
//             )}
//           </div>

//           {/* Webcam Modal */}
//           {showCamera && (
//             <div className="mt-4 flex flex-col items-center border p-4 rounded-lg shadow-md">
//               <ReactWebcamCapture setCapturedImage={handleCapture} />
//               <Button
//                 variant="destructive"
//                 onClick={() => setShowCamera(false)}
//                 className="mt-2"
//               >
//                 Cancel
//               </Button>
//             </div>
//           )}

//           <Button type="submit" disabled={submitting} className="w-full">
//             {submitting ? "Submitting..." : "Signup"}
//           </Button>
//         </form>
//       </Card>
//     </div>
//   );
// };

// export default Signup;




// import { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mic, Upload, Camera } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";

// const Signup = () => {
//   const navigate = useNavigate();
//   const [step, setStep] = useState<"role" | "user" | "creator">("role");
//   const [selectedRole, setSelectedRole] = useState<"user" | "creator" | null>(null);

//   const [govtIdFile, setGovtIdFile] = useState<File | null>(null);
//   const [livePhoto, setLivePhoto] = useState<string | null>(null);
//   const [showCamera, setShowCamera] = useState(false);
//   const videoRef = useRef<HTMLVideoElement | null>(null);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);

//   // Cleanup camera on unmount
//   useEffect(() => {
//     return () => {
//       if (videoRef.current && videoRef.current.srcObject) {
//         const stream = videoRef.current.srcObject as MediaStream;
//         stream.getTracks().forEach((t) => t.stop());
//       }
//     };
//   }, []);

//   const handleRoleSelect = (role: "user" | "creator") => {
//     setSelectedRole(role);
//     setStep(role);
//   };

//   const handleGovIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files?.[0]) {
//       setGovtIdFile(e.target.files[0]);
//     }
//   };

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//         await videoRef.current.play();
//         setShowCamera(true);
//       }
//     } catch (err) {
//       alert("Camera access denied or not available.");
//     }
//   };

//   const capturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     if (video && canvas) {
//       const ctx = canvas.getContext("2d");
//       canvas.width = video.videoWidth;
//       canvas.height = video.videoHeight;
//       ctx?.drawImage(video, 0, 0);
//       const imageData = canvas.toDataURL("image/png");
//       setLivePhoto(imageData);
//       // stop video
//       const stream = video.srcObject as MediaStream;
//       stream.getTracks().forEach((t) => t.stop());
//       setShowCamera(false);
//       video.srcObject = null;
//     }
//   };

//   const dataURLtoBlob = (dataURL: string): Blob => {
//     const byteString = atob(dataURL.split(",")[1]);
//     const mimeString = dataURL.split(",")[0].split(":")[1].split(";")[0];
//     const ab = new ArrayBuffer(byteString.length);
//     const ia = new Uint8Array(ab);
//     for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
//     return new Blob([ab], { type: mimeString });
//   };

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const form = e.target as HTMLFormElement;
//     const email = form.email.value;
//     const password = form.password.value;
//     const confirmPassword = form.confirmPassword.value;

//     if (password !== confirmPassword) {
//       alert("Passwords do not match.");
//       return;
//     }

//     try {
//       const formData = new FormData();
//       formData.append("email", email);
//       formData.append("password", password);
//       formData.append("role", selectedRole!);

//       if (selectedRole === "creator") {
//         if (!govtIdFile || !livePhoto) {
//           alert("Please upload government ID and take a live photo.");
//           return;
//         }
//         formData.append("govtId", govtIdFile);
//         formData.append("livePhoto", dataURLtoBlob(livePhoto));
//       }

//       const response = await fetch("http://localhost:3000/api/auth/signup", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         const errData = await response.json();
//         throw new Error(errData.message || "Signup failed");
//       }

//       const data = await response.json();
//       localStorage.setItem("token", data.token);
//       navigate("/login");
//     } catch (err) {
//       alert((err as Error).message);
//     }
//   };

//   return (
//     <div className="min-h-screen watercolor-secondary-bg relative overflow-hidden flex items-center justify-center p-6">
//       <div className="fixed inset-0 opacity-20">
//         <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse" />
//         <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-radial from-yellow-400/25 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
//       </div>

//       <div className="relative z-10 w-full max-w-md">
//         {step === "role" && (
//           <div className="space-y-6">
//             <div className="text-center mb-8">
//               <h1 className="text-3xl font-bold text-gray-800 mb-2">Join the Platform</h1>
//               <p className="text-gray-600">Choose your role to get started</p>
//             </div>
//             <div className="space-y-4">
//               <Card onClick={() => handleRoleSelect("user")} className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300">
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
//                     <User className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-semibold text-gray-800">I'm a User</h3>
//                   <p className="text-gray-600">Listen, invest, and collect music NFTs</p>
//                 </div>
//               </Card>
//               <Card onClick={() => handleRoleSelect("creator")} className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300">
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto">
//                     <Mic className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-semibold text-gray-800">I'm a Creator</h3>
//                   <p className="text-gray-600">Upload, tokenize, and monetize your music</p>
//                 </div>
//               </Card>
//             </div>
//           </div>
//         )}

//         {(step === "user" || step === "creator") && (
//           <Card className="glass-panel rounded-3xl p-8">
//             <div className="text-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">{step === "creator" ? "Creator Signup" : "User Signup"}</h2>
//               <p className="text-gray-600">Create your account to get started</p>
//             </div>

//             <form onSubmit={handleSignup} className="space-y-6">
//               <div className="space-y-4">
//                 <Input name="email" type="email" placeholder="Email address" required className="rounded-xl" />
//                 <Input name="password" type="password" placeholder="Password" required className="rounded-xl" />
//                 <Input name="confirmPassword" type="password" placeholder="Confirm Password" required className="rounded-xl" />
//               </div>

//               {step === "creator" && (
//                 <div className="space-y-4 p-6 bg-white/20 rounded-xl">
//                   <h3 className="font-semibold text-gray-800">KYC Verification</h3>
//                   <div className="grid grid-cols-1 gap-4">
//                     {/* Government ID Upload */}
//                     <label className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors">
//                       <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Upload Government ID</p>
//                       <input type="file" accept="image/*,.pdf" onChange={handleGovIdChange} className="hidden" />
//                     </label>
//                     {/* Preview Uploaded ID */}
//                     {govtIdFile && (
//                       <p className="text-sm text-gray-700">Selected: {govtIdFile.name}</p>
//                     )}

//                     {/* Take Live Photo Button */}
//                     <button type="button" onClick={startCamera} className="w-full border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors">
//                       <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Take Live Photo</p>
//                     </button>

//                     {/* Live Video + Capture */}
//                     {showCamera && (
//                       <div className="text-center space-y-2">
//                         <video ref={videoRef} autoPlay className="rounded mx-auto shadow-md h-64 w-auto" />
//                         <button type="button" onClick={capturePhoto} className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600">
//                           Capture
//                         </button>
//                       </div>
//                     )}

//                     {/* Captured Preview */}
//                     {livePhoto && (
//                       <div className="text-center mt-4">
//                         <p className="text-sm text-gray-600 mb-2">Preview:</p>
//                         <img src={livePhoto} alt="Live Photo" className="mx-auto max-h-32 rounded-xl shadow-md" />
//                       </div>
//                     )}

//                     <canvas ref={canvasRef} className="hidden" />
//                   </div>
//                 </div>
//               )}

//               <Button type="submit" className="w-full py-3 text-lg bg-yellow-500 text-white hover:bg-yellow-600">
//                 {step === "creator" ? "Create & Verify Account" : "Create Account"}
//               </Button>
//             </form>

//             <div className="text-center mt-6">
//               <p className="text-gray-600">
//                 Already have an account?{' '}
//                 <button onClick={() => navigate("/login")} className="text-yellow-600 hover:underline">
//                   Login
//                 </button>
//               </p>
//             </div>
//           </Card>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Signup;




// import { useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mic, Mail, Lock, Upload, Camera } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";

// const Signup = () => {
//   const navigate = useNavigate();
//   const [step, setStep] = useState<"role" | "user" | "creator">("role");
//   const [selectedRole, setSelectedRole] = useState<"user" | "creator" | null>(null);

//   const [govtIdFile, setGovtIdFile] = useState<File | null>(null);
//   const [livePhoto, setLivePhoto] = useState<string | null>(null);
//   const [showCamera, setShowCamera] = useState(false);
//   const videoRef = useRef<HTMLVideoElement | null>(null);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);

//   const handleRoleSelect = (role: "user" | "creator") => {
//     setSelectedRole(role);
//     setStep(role);
//   };

//   const handleGovIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files?.[0]) {
//       setGovtIdFile(e.target.files[0]);
//     }
//   };

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//         await videoRef.current.play(); 
//         setShowCamera(true);
//       }
//     } catch (err) {
//       alert("Camera access denied or not available.");
//     }
//   };
  

//   const capturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     if (video && canvas) {
//       const ctx = canvas.getContext("2d");
//       canvas.width = video.videoWidth;
//       canvas.height = video.videoHeight;
//       ctx?.drawImage(video, 0, 0);
//       const imageData = canvas.toDataURL("image/png");
//       setLivePhoto(imageData);
//       // stop video
//       const stream = video.srcObject as MediaStream;
//       stream?.getTracks().forEach((t) => t.stop());
//       setShowCamera(false);
//     }
//   };

//   const dataURLtoBlob = (dataURL: string): Blob => {
//     const byteString = atob(dataURL.split(",")[1]);
//     const mimeString = dataURL.split(",")[0].split(":")[1].split(";")[0];
//     const ab = new ArrayBuffer(byteString.length);
//     const ia = new Uint8Array(ab);
//     for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
//     return new Blob([ab], { type: mimeString });
//   };

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const form = e.target as HTMLFormElement;
//     const email = form.email.value;
//     const password = form.password.value;
//     const confirmPassword = form.confirmPassword.value;

//     if (password !== confirmPassword) {
//       alert("Passwords do not match.");
//       return;
//     }

//     try {
//       const formData = new FormData();
//       formData.append("email", email);
//       formData.append("password", password);
//       formData.append("role", selectedRole!);

//       if (selectedRole === "creator") {
//         if (!govtIdFile || !livePhoto) {
//           alert("Please upload government ID and take a live photo.");
//           return;
//         }
//         formData.append("govtId", govtIdFile);
//         formData.append("livePhoto", dataURLtoBlob(livePhoto));
//       }

//       const response = await fetch("http://localhost:3000/api/auth/signup", {
//         method: "POST",
//         body: formData,
//       });

//       if (!response.ok) {
//         const errData = await response.json();
//         throw new Error(errData.message || "Signup failed");
//       }

//       const data = await response.json();
//       localStorage.setItem("token", data.token);
//       navigate("/login");
//     } catch (err) {
//       alert((err as Error).message);
//     }
//   };

//   return (
//     <div className="min-h-screen watercolor-secondary-bg relative overflow-hidden flex items-center justify-center p-6">
//       <div className="fixed inset-0 opacity-20">
//         <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-radial from-yellow-400/25 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="relative z-10 w-full max-w-md">
//         {step === "role" && (
//           <div className="space-y-6">
//             <div className="text-center mb-8">
//               <h1 className="text-3xl font-bold text-gray-800 mb-2">Join the Platform</h1>
//               <p className="text-gray-600">Choose your role to get started</p>
//             </div>
//             <div className="space-y-4">
//               <Card className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300"
//                     onClick={() => handleRoleSelect("user")}>
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
//                     <User className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-semibold text-gray-800">I'm a User</h3>
//                   <p className="text-gray-600">Listen, invest, and collect music NFTs</p>
//                 </div>
//               </Card>
//               <Card className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300"
//                     onClick={() => handleRoleSelect("creator")}>
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto">
//                     <Mic className="w-8 h-8 text-white" />
//                   </div>
//                   <h3 className="text-xl font-semibold text-gray-800">I'm a Creator</h3>
//                   <p className="text-gray-600">Upload, tokenize, and monetize your music</p>
//                 </div>
//               </Card>
//             </div>
//           </div>
//         )}

//         {(step === "user" || step === "creator") && (
//           <Card className="glass-panel rounded-3xl p-8">
//             <div className="text-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">
//                 {step === "creator" ? "Creator Signup" : "User Signup"}
//               </h2>
//               <p className="text-gray-600">Create your account to get started</p>
//             </div>

//             <form onSubmit={handleSignup} className="space-y-6">
//               <div className="space-y-4">
//                 <Input name="email" type="email" placeholder="Email address" required className="rounded-xl" />
//                 <Input name="password" type="password" placeholder="Password" required className="rounded-xl" />
//                 <Input name="confirmPassword" type="password" placeholder="Confirm Password" required className="rounded-xl" />
//               </div>

//               {step === "creator" && (
//                 <div className="space-y-4 p-6 bg-white/20 rounded-xl">
//                   <h3 className="font-semibold text-gray-800">KYC Verification</h3>
//                   <div className="grid grid-cols-1 gap-4">
//                     {/* Government ID Upload */}
//                     <label className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors">
//                       <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Upload Government ID</p>
//                       <input type="file" accept="image/*,.pdf" onChange={handleGovIdChange} className="hidden" />
//                     </label>

//                     {/* Take Live Photo */}
//                     <div
//                       onClick={startCamera}
//                       className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors"
//                     >
//                       <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Take Live Photo</p>
//                       {livePhoto && <img src={livePhoto} alt="Live Photo" className="mx-auto mt-2 max-h-32 rounded" />}
//                     </div>

//                     {showCamera && (
//                       <div className="text-center space-y-2">
//                         <video ref={videoRef} autoPlay className="rounded mx-auto shadow-md max-h-48" />
//                         <button type="button" onClick={capturePhoto} className="text-sm text-yellow-600 underline">
//                           Capture
//                         </button>
//                       </div>
//                     )}
//                     <canvas ref={canvasRef} className="hidden" />
//                   </div>
//                 </div>
//               )}

//               <Button type="submit" className="w-full py-3 text-lg bg-yellow-500 text-white hover:bg-yellow-600">
//                 {step === "creator" ? "Create & Verify Account" : "Create Account"}
//               </Button>
//             </form>

//             <div className="text-center mt-6">
//               <p className="text-gray-600">
//                 Already have an account?{" "}
//                 <button onClick={() => navigate("/login")} className="text-yellow-600 hover:underline">
//                   Login
//                 </button>
//               </p>
//             </div>
//           </Card>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Signup;




// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { User, Mic, Mail, Lock, Upload, Camera } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";

// const Signup = () => {
//   const navigate = useNavigate();
//   const [step, setStep] = useState<"role" | "user" | "creator">("role");
//   const [selectedRole, setSelectedRole] = useState<"user" | "creator" | null>(null);

//   const handleRoleSelect = (role: "user" | "creator") => {
//     setSelectedRole(role);
//     setStep(role);
//   };

//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();
  
//     const form = e.target as HTMLFormElement;
//     const email = form.email.value;
//     const password = form.password.value;
//     const confirmPassword = form.confirmPassword.value;
  
//     if (password !== confirmPassword) {
//       alert("Passwords do not match.");
//       return;
//     }
  
//     try {
//       const response = await fetch("http://localhost:3000/api/auth/signup", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email,
//           password,
//           role: selectedRole, 
//         }),
//       });
  
//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || "Signup failed");
//       }
  
//       const data = await response.json();
  
      
//       localStorage.setItem("token", data.token);
  
      
//       navigate("/login");
//     } catch (error) {
//       alert((error as Error).message);
//     }
//   };
  

//   return (
//     <div className="min-h-screen watercolor-secondary-bg relative overflow-hidden flex items-center justify-center p-6">
//       {/* Ambient background effects */}
//       <div className="fixed inset-0 opacity-20">
//         <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-radial from-purple-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-radial from-yellow-400/25 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="relative z-10 w-full max-w-md">
//         {step === "role" && (
//           <div className="space-y-6">
//             <div className="text-center mb-8">
//               <h1 className="text-3xl font-bold text-gray-800 mb-2">Join the Platform</h1>
//               <p className="text-gray-600">Choose your role to get started</p>
//             </div>

//             <div className="space-y-4">
//               <Card 
//                 className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
//                 onClick={() => handleRoleSelect("user")}
//               >
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
//                     <User className="w-8 h-8 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-800">I'm a User</h3>
//                     <p className="text-gray-600">Listen, invest, and collect music NFTs</p>
//                   </div>
//                 </div>
//               </Card>

//               <Card 
//                 className="glass-panel rounded-2xl p-6 cursor-pointer hover:scale-105 transition-all duration-300 glow-golden liquid-glow group"
//                 onClick={() => handleRoleSelect("creator")}
//               >
//                 <div className="text-center space-y-4">
//                   <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mx-auto group-hover:pulse-golden">
//                     <Mic className="w-8 h-8 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold text-gray-800">I'm a Creator</h3>
//                     <p className="text-gray-600">Upload, tokenize, and monetize your music</p>
//                   </div>
//                 </div>
//               </Card>
//             </div>
//           </div>
//         )}

//         {(step === "user" || step === "creator") && (
//           <Card className="glass-panel rounded-3xl p-8 glow-golden slide-in-right">
//             <div className="text-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-2">
//                 {step === "creator" ? "Creator Signup" : "User Signup"}
//               </h2>
//               <p className="text-gray-600">Create your account to get started</p>
//             </div>

//             <form onSubmit={handleSignup} className="space-y-6">
//               <div className="space-y-4">
//                <Input name="email" type="email" placeholder="Email address" className="rounded-xl" required />
//                <Input name="password" type="password" placeholder="Password" className="rounded-xl" required />
//                <Input name="confirmPassword" type="password" placeholder="Confirm Password" className="rounded-xl" required />

//               </div>

//               {step === "creator" && (
//                 <div className="space-y-4 p-6 bg-white/20 rounded-xl">
//                   <h3 className="font-semibold text-gray-800">KYC Verification</h3>
//                   <div className="grid grid-cols-1 gap-4">
//                     <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors">
//                       <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Upload Government ID</p>
//                     </div>
//                     <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:border-yellow-400 transition-colors">
//                       <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
//                       <p className="text-sm text-gray-600">Take Live Photo</p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               <Button
//                 type="submit"
//                 className="w-full py-3 text-lg bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white glow-golden liquid-glow"
//               >
//                 {step === "creator" ? "Create & Verify Account" : "Create Account"}
//               </Button>
//             </form>

//             <div className="text-center mt-6">
//               <p className="text-gray-600">
//                 Already have an account?{" "}
//                 <button
//                   onClick={() => navigate("/login")}
//                   className="text-yellow-600 hover:text-yellow-700 font-medium"
//                 >
//                   Login
//                 </button>
//               </p>
//             </div>
//           </Card>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Signup;