// // // // // import React, { useState } from 'react';

// // // // // // You can add a CSS file like LoginPage.css for styling
// // // // // // import './LoginPage.css'; 

// // // // // function LoginPage() {
// // // // //   // 1. State to store the form data
// // // // //   const [email, setEmail] = useState('');
// // // // //   const [password, setPassword] = useState('');
// // // // //   const [error, setError] = useState('');

// // // // //   // 2. Handle form submission
// // // // //   const handleSubmit = (event: { preventDefault: () => void; }) => {
// // // // //     // Prevents the browser from reloading the page
// // // // //     event.preventDefault(); 
// // // // //     setError(''); // Clear previous errors

// // // // //     if (!email || !password) {
// // // // //       setError('Please enter both email and password.');
// // // // //       return;
// // // // //     }

// // // // //     // --- Replace this with your actual login/authentication logic (e.g., calling an API) ---
// // // // //     if (email === 'user@example.com' && password === 'password') {
// // // // //       alert('Login Successful!');
// // // // //       // In a real app, you would redirect the user here
// // // // //     } else {
// // // // //       setError('Invalid email or password.');
// // // // //     }
// // // // //     // -----------------------------------------------------------------------------------
// // // // //   };

// // // // //   return (
// // // // //     <div className="login-page-container">
// // // // //       <form className="login-form" onSubmit={handleSubmit}>
// // // // //         <h2>Sign In to TrustLedger</h2>
        
// // // // //         {/* Display Error Message */}
// // // // //         {error && <div className="error-message" style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}

// // // // //         {/* Email Input */}
// // // // //         <div className="input-group">
// // // // //           <label htmlFor="email">Email</label>
// // // // //           <input
// // // // //             type="email"
// // // // //             id="email"
// // // // //             value={email}
// // // // //             onChange={(e) => setEmail(e.target.value)}
// // // // //             placeholder="enter your email"
// // // // //             required
// // // // //           />
// // // // //         </div>

// // // // //         {/* Password Input */}
// // // // //         <div className="input-group">
// // // // //           <label htmlFor="password">Password</label>
// // // // //           <input
// // // // //             type="password"
// // // // //             id="password"
// // // // //             value={password}
// // // // //             onChange={(e) => setPassword(e.target.value)}
// // // // //             placeholder="enter your password"
// // // // //             required
// // // // //           />
// // // // //         </div>

// // // // //         {/* Submit Button */}
// // // // //         <button type="submit" className="login-button">
// // // // //           Log In
// // // // //         </button>

// // // // //         <p className="forgot-password">
// // // // //           <a href="#">Forgot Password?</a>
// // // // //         </p>
// // // // //       </form>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default LoginPage;
// // // // import React, { useState } from 'react';

// // // // // 1. Define the props interface to accept the onLoginSuccess function
// // // // interface LoginPageProps {
// // // //   onLoginSuccess: () => void;
// // // // }

// // // // // Ensure you have an appropriate CSS file (e.g., in src/components/LoginPage.css)
// // // // // import './LoginPage.css'; 

// // // // // 2. Accept and use the defined props interface
// // // // function LoginPage({ onLoginSuccess }: LoginPageProps): JSX.Element { 
// // // //   // State variables are implicitly typed as string, but explicitly typing them is good practice
// // // //   const [email, setEmail] = useState<string>('');
// // // //   const [password, setPassword] = useState<string>('');
// // // //   const [error, setError] = useState<string>('');

// // // //   // 3. Use the correct type for the form submit event
// // // //   const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
// // // //     // Prevents the browser from reloading the page
// // // //     event.preventDefault(); 
// // // //     setError(''); // Clear previous errors

// // // //     if (!email || !password) {
// // // //       setError('Please enter both email and password.');
// // // //       return;
// // // //     }

// // // //     // --- Placeholder Login/Authentication Logic ---
// // // //     if (email === 'user@trustledger.com' && password === 'password') {
      
// // // //       // *** 4. CRUCIAL STEP: CALL THE PARENT FUNCTION ***
// // // //       // This switches the `isLoggedIn` state in App.tsx to true.
// // // //       console.log('Login attempt successful. Calling onLoginSuccess.');
// // // //       onLoginSuccess();
      
// // // //     } else {
// // // //       setError('Invalid email or password.');
// // // //     }
// // // //     // ---------------------------------------------
// // // //   };

// // // //   // 5. Use correct typing for input change events (although often inferred)
// // // //   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
// // // //     setEmail(e.target.value);
// // // //   };
  
// // // //   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
// // // //     setPassword(e.target.value);
// // // //   };

// // // //   return (
// // // //     <div className="login-page-container min-h-screen flex items-center justify-center bg-gray-100">
// // // //       <form className="login-form bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm" onSubmit={handleSubmit}>
// // // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Sign In to TrustLedger</h2>
        
// // // //         {/* Display Error Message */}
// // // //         {error && (
// // // //             <div className="error-message p-3 mb-4 rounded-lg bg-red-100 text-red-700 border border-red-300">
// // // //                 {error}
// // // //             </div>
// // // //         )}

// // // //         {/* Email Input */}
// // // //         <div className="input-group mb-4">
// // // //           <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
// // // //           <input
// // // //             type="email"
// // // //             id="email"
// // // //             value={email}
// // // //             onChange={handleEmailChange}
// // // //             placeholder="enter your email"
// // // //             required
// // // //             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// // // //           />
// // // //         </div>

// // // //         {/* Password Input */}
// // // //         <div className="input-group mb-6">
// // // //           <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
// // // //           <input
// // // //             type="password"
// // // //             id="password"
// // // //             value={password}
// // // //             onChange={handlePasswordChange}
// // // //             placeholder="enter your password"
// // // //             required
// // // //             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// // // //           />
// // // //         </div>

// // // //         {/* Submit Button */}
// // // //         <button 
// // // //           type="submit" 
// // // //           className="login-button w-full py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
// // // //         >
// // // //           Log In
// // // //         </button>

// // // //         <p className="forgot-password text-center mt-4 text-sm">
// // // //           <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline">Forgot Password?</a>
// // // //         </p>
// // // //       </form>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default LoginPage;
// // // import React, { useState } from 'react';

// // // // 1. Define the props interface to accept the onLoginSuccess function
// // // interface LoginPageProps {
// // //   onLoginSuccess: () => void;
// // // }

// // // // Ensure you have an appropriate CSS file (e.g., in src/components/LoginPage.css)
// // // // import './LoginPage.css'; 

// // // // 2. Switched to using React.FC (Functional Component) which correctly
// // // // infers the return type as JSX.Element and uses the defined props interface.
// // // const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => { 
  
// // //   const [email, setEmail] = useState<string>('');
// // //   const [password, setPassword] = useState<string>('');
// // //   const [error, setError] = useState<string>('');

// // //   // 3. Use the correct type for the form submit event
// // //   const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
// // //     // Prevents the browser from reloading the page
// // //     event.preventDefault(); 
// // //     setError(''); // Clear previous errors

// // //     if (!email || !password) {
// // //       setError('Please enter both email and password.');
// // //       return;
// // //     }

// // //     // --- Placeholder Login/Authentication Logic ---
// // //     if (email === 'user@trustledger.com' && password === 'password') {
      
// // //       // CRUCIAL STEP: CALL THE PARENT FUNCTION
// // //       console.log('Login attempt successful. Calling onLoginSuccess.');
// // //       onLoginSuccess();
      
// // //     } else {
// // //       setError('Invalid email or password.');
// // //     }
// // //     // ---------------------------------------------
// // //   };

// // //   // 5. Use correct typing for input change events 
// // //   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
// // //     setEmail(e.target.value);
// // //   };
  
// // //   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
// // //     setPassword(e.target.value);
// // //   };

// // //   return (
// // //     <div className="login-page-container min-h-screen flex items-center justify-center bg-gray-100">
// // //       <form className="login-form bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm" onSubmit={handleSubmit}>
// // //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Sign In to TrustLedger</h2>
        
// // //         {/* Display Error Message */}
// // //         {error && (
// // //             <div className="error-message p-3 mb-4 rounded-lg bg-red-100 text-red-700 border border-red-300">
// // //                 {error}
// // //             </div>
// // //         )}

// // //         {/* Email Input */}
// // //         <div className="input-group mb-4">
// // //           <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
// // //           <input
// // //             type="email"
// // //             id="email"
// // //             value={email}
// // //             onChange={handleEmailChange}
// // //             placeholder="enter your email"
// // //             required
// // //             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// // //           />
// // //         </div>

// // //         {/* Password Input */}
// // //         <div className="input-group mb-6">
// // //           <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
// // //           <input
// // //             type="password"
// // //             id="password"
// // //             value={password}
// // //             onChange={handlePasswordChange}
// // //             placeholder="enter your password"
// // //             required
// // //             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// // //           />
// // //         </div>

// // //         {/* Submit Button */}
// // //         <button 
// // //           type="submit" 
// // //           className="login-button w-full py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
// // //         >
// // //           Log In
// // //         </button>

// // //         <p className="forgot-password text-center mt-4 text-sm">
// // //           <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline">Forgot Password?</a>
// // //         </p>
// // //       </form>
// // //     </div>
// // //   );
// // // }

// // // export default LoginPage;
// // import React, { useState } from 'react';
// // import { auth } from './firebase'; 
// // import { signInWithEmailAndPassword } from 'firebase/auth';

// // // Define the props interface: The component must accept onLoginSuccess function
// // interface LoginPageProps {
// //   onLoginSuccess: () => void;
// // }

// // // Use React.FC for correct TypeScript definition of the functional component
// // const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => { 
  
// //   const [email, setEmail] = useState<string>('');
// //   const [password, setPassword] = useState<string>('');
// //   const [error, setError] = useState<string>('');
// //   const [isLoading, setIsLoading] = useState<boolean>(false); 

// //   // Asynchronous function to handle the form submission and Firebase call
// //   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
// //     event.preventDefault(); 
// //     setError('');

// //     if (!email || !password) {
// //       setError('Please enter both email and password.');
// //       return;
// //     }

// //     setIsLoading(true); // Start loading state

// //     try {
// //       // 🛑 FIREBASE AUTHENTICATION 🛑
// //       await signInWithEmailAndPassword(auth, email, password);
      
// //       // Success! Notify the parent component (App.tsx)
// //       console.log('Login successful with Firebase!');
// //       onLoginSuccess();
      
// //     } catch (error: any) {
// //       // Error handling for Firebase
// //       console.error("Firebase Auth Error:", error.code, error.message);
// //       let userFriendlyMessage = 'Login failed. Please check your credentials.';

// //       if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
// //         userFriendlyMessage = 'Invalid email or password.';
// //       } else if (error.code === 'auth/too-many-requests') {
// //         userFriendlyMessage = 'Access temporarily blocked due to too many failed attempts.';
// //       }
      
// //       setError(userFriendlyMessage);
// //     } finally {
// //       setIsLoading(false); // Stop loading
// //     }
// //   };

// //   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
// //     setEmail(e.target.value);
// //   };
  
// //   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
// //     setPassword(e.target.value);
// //   };

// //   return (
// //     <div className="login-page-container min-h-screen flex items-center justify-center bg-gray-100">
// //       <form className="login-form bg-white p-8 rounded-xl shadow-2xl w-full max-w-sm" onSubmit={handleSubmit}>
// //         <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Sign In to TrustLedger</h2>
        
// //         {/* Display Error Message */}
// //         {error && (
// //             <div className="error-message p-3 mb-4 rounded-lg bg-red-100 text-red-700 border border-red-300">
// //                 {error}
// //             </div>
// //         )}

// //         {/* Email Input */}
// //         <div className="input-group mb-4">
// //           <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
// //           <input
// //             type="email"
// //             id="email"
// //             value={email}
// //             onChange={handleEmailChange}
// //             placeholder="enter your email"
// //             required
// //             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //           />
// //         </div>

// //         {/* Password Input */}
// //         <div className="input-group mb-6">
// //           <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
// //           <input
// //             type="password"
// //             id="password"
// //             value={password}
// //             onChange={handlePasswordChange}
// //             placeholder="enter your password"
// //             required
// //             className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //           />
// //         </div>

// //         {/* Submit Button */}
// //         <button 
// //           type="submit" 
// //           disabled={isLoading} // Disable button while loading
// //           className={`login-button w-full py-2 font-semibold rounded-lg shadow-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
// //             isLoading 
// //               ? 'bg-gray-400 cursor-not-allowed' 
// //               : 'bg-blue-600 text-white hover:bg-blue-700'
// //           }`}
// //         >
// //           {isLoading ? 'Signing In...' : 'Log In'}
// //         </button>

// //         <p className="forgot-password text-center mt-4 text-sm">
// //           <a href="#" className="text-blue-600 hover:text-blue-800 hover:underline">Forgot Password?</a>
// //         </p>
// //       </form>
// //     </div>
// //   );
// // }

// // export default LoginPage;

// // import React, { useState } from "react";
// // import { auth } from "./firebase"; 
// // import { signInWithEmailAndPassword } from "firebase/auth";

// // interface LoginPageProps {
// //   onLoginSuccess: () => void;
// // }

// // const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState("");
// //   const [isLoading, setIsLoading] = useState(false);

// //   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
// //     event.preventDefault();
// //     setError("");

// //     if (!email || !password) {
// //       setError("Please enter both email and password.");
// //       return;
// //     }

// //     setIsLoading(true);

// //     try {
// //       await signInWithEmailAndPassword(auth, email, password);
// //       console.log("Login successful!");
// //       onLoginSuccess();
// //     } catch (error: any) {
// //       console.error("Login Error:", error.code);
// //       let msg = "Login failed. Check your credentials.";

// //       if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
// //         msg = "Invalid email or password.";
// //       } else if (error.code === "auth/too-many-requests") {
// //         msg = "Too many attempts. Try again later.";
// //       }

// //       setError(msg);
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //       <form className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm" onSubmit={handleSubmit}>
// //         <h2 className="text-3xl font-bold text-center mb-6">Sign In</h2>

// //         {error && (
// //           <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
// //             {error}
// //           </div>
// //         )}

// //         <label className="block mb-2">Email</label>
// //         <input type="email" className="w-full border p-2 rounded mb-4" value={email} onChange={e => setEmail(e.target.value)} />

// //         <label className="block mb-2">Password</label>
// //         <input type="password" className="w-full border p-2 rounded mb-6" value={password} onChange={e => setPassword(e.target.value)} />

// //         <button disabled={isLoading} className={`w-full py-2 rounded ${isLoading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
// //           {isLoading ? "Signing in..." : "Log In"}
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default LoginPage;
// import { useState } from "react";
// import { Button } from "./ui/button";
// import { Input } from "./ui/input";
// import { Label } from "./ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
// import { Shield, CheckCircle, Users, TrendingUp } from "lucide-react";

// import { auth } from "./firebase";
// import { signInWithEmailAndPassword } from "firebase/auth";

// interface LoginPageProps {
//   onLoginSuccess: () => void;
// }

// export function LoginPage({ onLoginSuccess }: LoginPageProps) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");

//     if (!email || !password) {
//       setError("Please enter both email and password.");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       console.log("✅ Login successful!");
//       onLoginSuccess();
//     } catch (error: any) {
//       console.error("Login Error:", error.code);
//       let msg = "Login failed. Check your credentials.";

//       if (
//         error.code === "auth/user-not-found" ||
//         error.code === "auth/wrong-password" ||
//         error.code === "auth/invalid-credential"
//       ) {
//         msg = "Invalid email or password.";
//       } else if (error.code === "auth/too-many-requests") {
//         msg = "Too many attempts. Try again later.";
//       }

//       setError(msg);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50 flex">
//       {/* Left Side Branding stays unchanged */}
//       <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-600 to-blue-600 p-12 flex-col justify-between relative overflow-hidden">
//         {/* ... your left section remains exactly the same ... */}
//         {/* ✅ No change needed */}
//       </div>

//       {/* Right Side Login Form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
//         <div className="w-full max-w-md">
//           <Card className="border-gray-200 shadow-lg">
//             <CardHeader className="space-y-1 pb-4">
//               <CardTitle className="text-2xl text-gray-900">Welcome Back</CardTitle>
//               <CardDescription className="text-gray-600">
//                 Sign in to access your dashboard
//               </CardDescription>
//             </CardHeader>

//             <CardContent>
//               {error && (
//                 <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-600 rounded-md text-sm">
//                   {error}
//                 </div>
//               )}

//               <form onSubmit={handleSubmit} className="space-y-5">
//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="text-gray-700">
//                     Email
//                   </Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="h-11 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
//                     required
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="password" className="text-gray-700">
//                     Password
//                   </Label>
//                   <Input
//                     id="password"
//                     type="password"
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     className="h-11 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
//                     required
//                   />
//                 </div>

//                 <Button
//                   type="submit"
//                   disabled={isLoading}
//                   className="w-full h-11 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white shadow-md"
//                 >
//                   {isLoading ? "Signing in..." : "Login to Dashboard"}
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Shield, CheckCircle, Users, TrendingUp } from "lucide-react";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase"; // ✅ Update path if needed

interface LoginPageProps {
  onLoginSuccess: () => void;
  onShowSignup: () => void;
}

export function LoginPage({ onLoginSuccess , onShowSignup}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLoginSuccess();
    } catch (err: any) {
      console.log(err.code);

      let msg = "Login failed. Check credentials.";

      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        msg = "Invalid email or password.";
      } else if (err.code === "auth/too-many-requests") {
        msg = "Too many attempts. Try again later.";
      }

      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50 flex">
      {/* Left Side UI remains unchanged */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-600 to-blue-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <Shield className="w-7 h-7 text-teal-600" />
            </div>
            <div>
              <h1 className="text-white text-3xl">TrustLedger</h1>
              <p className="text-teal-100 text-sm">Digital-Powered SHG Management</p>
            </div>
          </div>

          <div className="space-y-6 mt-16">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg mb-1">Verified Transactions</h3>
                <p className="text-teal-100 text-sm">Every transaction is recorded on the firebase</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg mb-1">Member Trust Scores</h3>
                <p className="text-teal-100 text-sm">Track member integrity transparently.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg mb-1">Real-Time Analytics</h3>
                <p className="text-teal-100 text-sm">Data-driven performance insights.</p>
              </div>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-teal-100 text-sm mt-8">Trusted by 500+ SHGs</p>
      </div>

      {/* Right Side with Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Card className="border-gray-200 shadow-lg">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-2xl text-gray-900">Welcome Back</CardTitle>
              <CardDescription className="text-gray-600">
                Sign in to access your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {error && (
                  <div className="p-3 bg-red-100 text-red-700 rounded text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-11 bg-teal-600 hover:bg-teal-700 text-white shadow-md"
                >
                  {isLoading ? "Signing in..." : "Login"}
                </Button>
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{" "}
                        <button
                        onClick={() => onShowSignup()}
                        className="text-teal-600 hover:underline"
                        >
                        Create now
                        </button>
                    </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
