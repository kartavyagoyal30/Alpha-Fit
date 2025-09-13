// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   LuDroplet,
//   LuFlame,
//   LuDumbbell,
//   LuTrendingUp,
//   LuGamepad2,
//   LuCamera,
//   LuListTodo,
//   LuUser,
//   LuLogOut,
//   LuTrash2,
//   LuPencil,
// } from "react-icons/lu";

// /* Mock user and API fetchers — replace with real context/services */
// const useUser = () => ({
//   id: "u_1",
//   name: "Alex Morgan",
//   email: "alex@example.com",
//   avatarUrl: "",
// });
// const fetchTodayWorkout = async () => ({
//   title: "Upper Body Strength",
//   durationMin: 45,
//   focus: "Chest/Back",
//   scheduledAt: "6:30 PM",
// });
// const fetchTodayQuote = async () => {
//   const quotes = [
//     { q: "Small steps every day.", a: "Unknown" },
//     { q: "You don’t have to be extreme, just consistent.", a: "Unknown" },
//     { q: "Progress, not perfection.", a: "Unknown" },
//   ];
//   return quotes[Math.floor(Math.random() * quotes.length)];
// };

// /* Small circular progress component for the streak ring */
// function CircleProgress({
//   percent = 0,
//   size = 64,
//   stroke = 8,
//   trackColor = "#e5e7eb",
//   barColor = "#22c55e",
//   children,
// }) {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size} className="shrink-0">
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={trackColor}
//         strokeWidth={stroke}
//         fill="none"
//       />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={barColor}
//         strokeWidth={stroke}
//         fill="none"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//       />
//       <foreignObject x="0" y="0" width={size} height={size}>
//         <div className="w-full h-full flex items-center justify-center text-xs">
//           {children}
//         </div>
//       </foreignObject>
//     </svg>
//   );
// }

// export default function UserDashboard() {
//   const user = useUser();
//   const navigate = useNavigate();

//   const [active, setActive] = useState("dashboard");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition Tracker", icon: LuFlame },
//     { id: "gamification", label: "Gamification", icon: LuGamepad2 },
//     { id: "workout", label: "Workout Plan", icon: LuDumbbell },
//     { id: "progress", label: "Progress Tracker", icon: LuListTodo },
//   ];

//   // Daily quote
//   const [quote, setQuote] = useState({ q: "", a: "" });
//   useEffect(() => {
//     (async () => setQuote(await fetchTodayQuote()))();
//   }, []);

//   // Streak
//   const [days, setDays] = useState([
//     { d: "Mon", done: true },
//     { d: "Tue", done: true },
//     { d: "Wed", done: false },
//     { d: "Thu", done: true },
//     { d: "Fri", done: true },
//     { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);
//   const streak = useMemo(() => {
//     let s = 0;
//     for (let i = days.length - 1; i >= 0; i--) {
//       if (days[i].done) s++;
//       else break;
//     }
//     return s;
//   }, [days]);

//   // Nutrition state
//   const [meal, setMeal] = useState({
//     calories: 0,
//     protein: 0,
//     fat: 0,
//     carbs: 0,
//   });

//   // Water intake
//   const [waterGoal, setWaterGoal] = useState(3500);
//   const [waterMl, setWaterMl] = useState(0);
//   const waterPct = useMemo(() => {
//     if (!waterGoal || waterGoal <= 0) return 0;
//     return Math.min(100, Math.round((waterMl / waterGoal) * 100));
//   }, [waterMl, waterGoal]);

//   // Workout
//   const [todayWorkout, setTodayWorkout] = useState(null);
//   useEffect(() => {
//     (async () => setTodayWorkout(await fetchTodayWorkout()))();
//   }, []);

//   // Handlers
//   const toggleDay = (idx) => {
//     setDays((arr) =>
//       arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it))
//     );
//   };
//   const handleWaterGoalChange = (e) => setWaterGoal(Number(e.target.value || 0));
//   const handleWaterTodayChange = (e) =>
//     setWaterMl(Number(e.target.value || 0));
//   const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));
//   const resetWater = () => setWaterMl(0);
//   const quickAddMeal = () => {
//     setMeal((m) => ({
//       calories: m.calories + 450,
//       protein: m.protein + 30,
//       fat: m.fat + 12,
//       carbs: m.carbs + 45,
//     }));
//   };
//   const onLogout = () => {
//     navigate("/login");
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-lg p-5 flex flex-col">
//         {/* User avatar with dropdown */}
//         <div className="relative mb-6">
//           <button
//             onClick={() => setShowProfileMenu((prev) => !prev)}
//             className="flex items-center gap-3 w-full"
//           >
//             <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
//               {user.avatarUrl ? (
//                 <img
//                   src={user.avatarUrl}
//                   alt="avatar"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <LuUser className="text-gray-600" />
//               )}
//             </div>
//             <div className="text-left">
//               <p className="text-sm font-medium">{user.name}</p>
//               <p className="text-xs text-gray-500">{user.email}</p>
//             </div>
//           </button>

//           {showProfileMenu && (
//             <div className="absolute mt-2 w-48 bg-white border rounded-lg shadow-lg z-10">
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50">
//                 <LuUser /> Profile
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50">
//                 <LuPencil /> Update Profile
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
//                 <LuTrash2 /> Delete Account
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Navigation */}
//         <nav className="flex flex-col gap-2 flex-1">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.id}
//                 onClick={() => setActive(item.id)}
//                 aria-pressed={active === item.id}
//                 className={`flex items-center gap-3 px-4 py-2 rounded-lg transition text-sm font-medium
//                   ${
//                     active === item.id
//                       ? "bg-gradient-to-r from-pink-500 to-yellow-400 text-white"
//                       : "hover:bg-gray-50"
//                   }`}
//               >
//                 <Icon className="w-5 h-5" />
//                 <span>{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* Logout at bottom */}
//         <div className="mt-auto">
//           <button
//             onClick={onLogout}
//             className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-sm"
//           >
//             <LuLogOut /> Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 overflow-y-auto">
//         <div className="flex justify-between items-center mb-6">
//           <h1 className="text-2xl font-bold capitalize">
//             {menuItems.find((m) => m.id === active)?.label}
//           </h1>
//         </div>

//         {/* Dashboard content */}
//         {active === "dashboard" && (
//           <div className="space-y-6">
//             {/* Daily Quote */}
//             <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border">
//               <p className="text-sm text-gray-600">Daily Motivation</p>
//               <p className="mt-1 text-lg font-semibold">“{quote.q}”</p>
//               <p className="text-sm text-gray-500">— {quote.a || "Motivation"}</p>
//             </div>

//             {/* Streak + Water + Nutrition */}
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
//               {/* Streak */}
//               <div className="rounded-xl border bg-white p-4 shadow-sm">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm text-gray-500">Streak</p>
//                   <p className="text-xs text-gray-400">{streak} day(s)</p>
//                 </div>
//                 <div className="mt-3 flex items-center gap-3 overflow-x-auto pb-2">
//                   {days.map((day, idx) => {
//                     const percent = day.done ? 100 : 5;
//                     return (
//                       <div key={idx} className="flex flex-col items-center">
//                         <CircleProgress
//                           percent={percent}
//                           size={64}
//                           stroke={8}
//                           barColor={day.done ? "#22c55e" : "#e5e7eb"}
//                         >
//                           <span
//                             className={`text-[11px] ${
//                               day.done ? "text-green-600" : "text-gray-400"
//                             }`}
//                           >
//                             {day.d}
//                           </span>
//                         </CircleProgress>
//                         <button
//                           className="mt-1 text-[11px] text-blue-600 hover:underline"
//                           onClick={() => toggleDay(idx)}
//                         >
//                           {day.done ? "Mark off" : "Mark done"}
//                         </button>
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>

//               {/* Water */}
//               <div className="rounded-xl border bg-white p-4 shadow-sm">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm text-gray-500">Water</p>
//                   <LuDroplet className="text-blue-500" />
//                 </div>
//                 <div className="mt-3 grid grid-cols-2 gap-3">
//                   <div>
//                     <label className="text-xs text-gray-500">Goal (ml)</label>
//                     <input
//                       type="number"
//                       value={waterGoal}
//                       min={0}
//                       onChange={handleWaterGoalChange}
//                       className="mt-1 w-full rounded-md border px-2 py-1 text-sm"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-xs text-gray-500">Today (ml)</label>
//                     <input
//                       type="number"
//                       value={waterMl}
//                       min={0}
//                       onChange={handleWaterTodayChange}
//                       className="mt-1 w-full rounded-md border px-2 py-1 text-sm"
//                     />
//                   </div>
//                 </div>
//                 <div className="mt-3 h-2 w-full bg-gray-100 rounded-full">
//                   <div
//                     className="h-2 bg-blue-500 rounded-full"
//                     style={{ width: `${waterPct}%` }}
//                   />
//                 </div>
//                 <div className="mt-3 flex gap-2">
//                   {[200, 300, 500].map((amt) => (
//                     <button
//                       key={amt}
//                       onClick={() => addWater(amt)}
//                       className="px-3 py-1 text-xs rounded-md border hover:bg-gray-50"
//                     >
//                       +{amt}ml
//                     </button>
//                   ))}
//                   <button
//                     onClick={resetWater}
//                     className="ml-auto px-3 py-1 text-xs rounded-md border hover:bg-gray-50"
//                   >
//                     Reset
//                   </button>
//                 </div>
//               </div>

//               {/* Nutrition */}
//               <div className="rounded-xl border bg-white p-4 shadow-sm">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm text-gray-500">Nutrition today</p>
//                   <LuFlame className="text-orange-500" />
//                 </div>
//                 <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
//                   <div className="rounded-lg border p-3 bg-orange-50 border-orange-200 text-center">
//                     <p className="text-xs text-gray-600">Calories</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.calories} kcal
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3 bg-emerald-50 border-emerald-200 text-center">
//                     <p className="text-xs text-gray-600">Protein</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.protein} g
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3 bg-yellow-50 border-yellow-200 text-center">
//                     <p className="text-xs text-gray-600">Fat</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.fat} g
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3 bg-blue-50 border-blue-200 text-center">
//                     <p className="text-xs text-gray-600">Carbs</p>
//                     <p className="text-lg font-semibold mt-0.5">
//                       {meal.carbs} g
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-3 flex gap-2">
//                   <button
//                     onClick={quickAddMeal}
//                     className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border hover:bg-gray-50"
//                   >
//                     <LuListTodo /> Quick add
//                   </button>
//                   <Link
//                     to="/food-log"
//                     className="px-3 py-1.5 rounded-md border hover:bg-gray-50"
//                   >
//                     Open food log
//                   </Link>
//                   <Link
//                     to="/food-checker"
//                     className="px-3 py-1.5 rounded-md border hover:bg-gray-50"
//                   >
//                     Food log checker
//                   </Link>
//                 </div>
//               </div>
//             </div>

//             {/* Workout */}
//             <div className="rounded-xl border bg-white p-4 shadow-sm">
//               <div className="flex items-center justify-between">
//                 <h3 className="font-semibold">Today’s workout</h3>
//                 <Link
//                   to="/schedule"
//                   className="text-sm text-blue-600 hover:underline"
//                 >
//                   View schedule
//                 </Link>
//               </div>
//               {todayWorkout ? (
//                 <div className="mt-2 grid grid-cols-1 sm:grid-cols-4 gap-3">
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Title</p>
//                     <p className="font-medium">{todayWorkout.title}</p>
//                   </div>
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Focus</p>
//                     <p className="font-medium">{todayWorkout.focus}</p>
//                   </div>
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Duration</p>
//                     <p className="font-medium">
//                       {todayWorkout.durationMin} min
//                     </p>
//                   </div>
//                   <div className="rounded-lg border p-3">
//                     <p className="text-xs text-gray-500">Scheduled</p>
//                     <p className="font-medium">{todayWorkout.scheduledAt}</p>
//                   </div>
//                 </div>
//               ) : (
//                 <p className="text-sm text-gray-500 mt-2">
//                   No workout scheduled for today.
//                 </p>
//               )}
//               <div className="mt-3">
//                 <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-600 text-white">
//                   <LuDumbbell /> Start workout
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Other Sections */}
//         {active !== "dashboard" && (
//           <div className="bg-white shadow-md rounded-2xl p-6">
//             <h2 className="text-lg font-semibold mb-2">
//               {menuItems.find((m) => m.id === active)?.label}
//             </h2>
//             <p className="text-gray-600">
//               This is the <span className="font-semibold">{active}</span> section content.
//             </p>
//            </div>
//         )}
//       </main>
//     </div>
//   );
// }


// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   LuDroplet,
//   LuFlame,
//   LuDumbbell,
//   LuTrendingUp,
//   LuGamepad2,
//   LuCamera,
//   LuListTodo,
//   LuUser,
//   LuLogOut,
//   LuTrash2,
//   LuPencil,
//   LuPlus,
// } from "react-icons/lu";

// /* Mock user and API fetchers — replace with real context/services */
// const useUser = () => ({
//   id: "u_1",
//   name: "Alex Morgan",
//   email: "alex@example.com",
//   avatarUrl: "",
// });

// const fetchTodayWorkout = async () => ({
//   title: "Upper Body Strength",
//   durationMin: 45,
//   focus: "Chest/Back",
//   scheduledAt: "6:30 PM",
// });

// const fetchTodayQuote = async () => {
//   const quotes = [
//     { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
//     { q: "You don’t have to be extreme, just consistent.", a: "Unknown" },
//     { q: "Progress, not perfection.", a: "Unknown" },
//     { q: "Strive for progress, not perfection.", a: "Unknown" },
//   ];
//   return quotes[Math.floor(Math.random() * quotes.length)];
// };

// /* Small circular progress component for the streak ring */
// function CircleProgress({
//   percent = 0,
//   size = 64,
//   stroke = 8,
//   trackColor = "rgba(255, 255, 255, 0.1)",
//   barColor = "#8b5cf6",
//   children,
// }) {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size} className="shrink-0">
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={trackColor}
//         strokeWidth={stroke}
//         fill="none"
//       />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={barColor}
//         strokeWidth={stroke}
//         fill="none"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//         className="transition-all duration-500"
//       />
//       {children && (
//         <foreignObject x="0" y="0" width={size} height={size}>
//           <div className="w-full h-full flex items-center justify-center text-xs text-white">
//             {children}
//           </div>
//         </foreignObject>
//       )}
//     </svg>
//   );
// }

// const StatCard = ({
//   icon,
//   title,
//   value,
//   unit,
//   colorClass,
//   bgColorClass,
// }) => (
//   <div
//     className={`rounded-xl p-4 text-center transition-all duration-300 ${bgColorClass}`}
//   >
//     <div
//       className={`mx-auto h-10 w-10 mb-2 rounded-full flex items-center justify-center ${colorClass}`}
//     >
//       {icon}
//     </div>
//     <p className="text-lg font-bold text-white">
//       {value} <span className="text-sm font-normal text-gray-300">{unit}</span>
//     </p>
//     <p className="text-xs text-gray-400">{title}</p>
//   </div>
// );

// export default function UserDashboard() {
//   const user = useUser();
//   const navigate = useNavigate();

//   const [active, setActive] = useState("dashboard");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);

//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition", icon: LuFlame },
//     { id: "gamification", label: "Challenges", icon: LuGamepad2 },
//     { id: "workout", label: "Workouts", icon: LuDumbbell },
//     { id: "progress", label: "Progress", icon: LuListTodo },
//   ];

//   // Daily quote
//   const [quote, setQuote] = useState({ q: "", a: "" });
//   useEffect(() => {
//     (async () => setQuote(await fetchTodayQuote()))();
//   }, []);

//   // Streak State
//   const [showStreak, setShowStreak] = useState(false);
//   const [days, setDays] = useState([
//     { d: "Mon", done: true },
//     { d: "Tue", done: true },
//     { d: "Wed", done: false },
//     { d: "Thu", done: true },
//     { d: "Fri", done: true },
//     { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);
//   const streak = useMemo(() => {
//     let s = 0;
//     for (let i = days.length - 1; i >= 0; i--) {
//       if (days[i].done) s++;
//       else break;
//     }
//     return s;
//   }, [days]);

//   // Nutrition state
//   const [meal, setMeal] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });

//   // Water intake
//   const [waterGoal, setWaterGoal] = useState(3500);
//   const [waterMl, setWaterMl] = useState(0);
//   const waterPct = useMemo(() => {
//     if (!waterGoal || waterGoal <= 0) return 0;
//     return Math.min(100, Math.round((waterMl / waterGoal) * 100));
//   }, [waterMl, waterGoal]);

//   // Workout
//   const [todayWorkout, setTodayWorkout] = useState(null);
//   useEffect(() => {
//     (async () => setTodayWorkout(await fetchTodayWorkout()))();
//   }, []);

//   // Handlers
//   const toggleDay = (idx) => {
//     setDays((arr) => arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)));
//   };
//   const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));
//   const quickAddMeal = () => {
//     setMeal((m) => ({
//       calories: m.calories + 450,
//       protein: m.protein + 30,
//       fat: m.fat + 12,
//       carbs: m.carbs + 45,
//     }));
//   };
//   const onLogout = () => navigate("/login");

//   const GlowCard = ({ children, className = "" }) => (
//     <div
//       className={`relative bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:scale-[1.02] ${className}`}
//     >
//       <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
//       <div className="relative p-5 h-full">{children}</div>
//     </div>
//   );

//   return (
//     <div className="flex h-screen bg-gray-900 text-white font-sans">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gray-800/80 backdrop-blur-sm p-5 flex flex-col border-r border-gray-700">
//         <div className="relative mb-8">
//           <button
//             onClick={() => setShowProfileMenu((p) => !p)}
//             className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
//           >
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center overflow-hidden">
//               {user.avatarUrl ? (
//                 <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
//               ) : (
//                 <LuUser size={20} />
//               )}
//             </div>
//             <div>
//               <p className="text-sm font-semibold">{user.name}</p>
//               <p className="text-xs text-gray-400">{user.email}</p>
//             </div>
//           </button>
//           {showProfileMenu && (
//             <div className="absolute mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 animate-fade-in-down">
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors">
//                 <LuUser /> Profile
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors">
//                 <LuPencil /> Update
//               </button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/20 transition-colors">
//                 <LuTrash2 /> Delete
//               </button>
//             </div>
//           )}
//         </div>
//         <nav className="flex flex-col gap-2 flex-1">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             const isActive = active === item.id;
//             return (
//               <button
//                 key={item.id}
//                 onClick={() => setActive(item.id)}
//                 aria-pressed={isActive}
//                 className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 text-sm font-medium ${
//                   isActive
//                     ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30"
//                     : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
//                 }`}
//               >
//                 <Icon className="w-5 h-5" />
//                 <span>{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>
//         <div className="mt-auto">
//           <button
//             onClick={onLogout}
//             className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors text-sm"
//           >
//             <LuLogOut /> Logout
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-8 overflow-y-auto">
//         <h1 className="text-3xl font-bold capitalize mb-8">
//           {menuItems.find((m) => m.id === active)?.label}
//         </h1>

//         {active === "dashboard" && (
//           <div className="space-y-8 animate-fade-in">
//             <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 rounded-2xl p-6 border border-purple-700/50 shadow-lg">
//               <p className="text-sm text-gray-300">Daily Motivation</p>
//               <p className="mt-2 text-xl font-semibold text-white">“{quote.q}”</p>
//               <p className="text-right text-sm text-gray-400">— {quote.a}</p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
//               {/* Streak Card */}
//               <div className="relative col-span-1 md:col-span-2 xl:col-span-2 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-5 flex flex-col justify-center items-center h-64 overflow-hidden">
//                 <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
//                 <div className="relative w-full h-full flex flex-col items-center justify-center">
//                   {showStreak ? (
//                     <div className="w-full text-center">
//                       <h3 className="font-semibold mb-4">Weekly Progress</h3>
//                       <div className="flex justify-center items-center gap-2 overflow-x-auto pb-2">
//                         {days.map((day, idx) => (
//                           <div key={idx} className="flex flex-col items-center gap-1 shrink-0">
//                             <CircleProgress
//                               percent={day.done ? 100 : 5}
//                               size={50}
//                               stroke={5}
//                               barColor={day.done ? "#10b981" : "#4b5563"}
//                             >
//                               <span className={`text-xs font-bold ${day.done ? "text-emerald-400" : "text-gray-400"}`}>
//                                 {day.d}
//                               </span>
//                             </CircleProgress>
//                             <button onClick={() => toggleDay(idx)} className="text-xs text-blue-400 hover:underline">
//                               {day.done ? "Undo" : "Mark"}
//                             </button>
//                           </div>
//                         ))}
//                       </div>
//                       <button onClick={() => setShowStreak(false)} className="mt-4 text-sm text-gray-400 hover:text-white">
//                         Back to Streak
//                       </button>
//                     </div>
//                   ) : (
//                     <div className="text-center cursor-pointer" onClick={() => setShowStreak(true)}>
//                       <p className="text-gray-400 text-sm">Current Streak</p>
//                       <p className="text-6xl font-bold text-teal-400 my-2">{streak}</p>
//                       <p className="text-lg text-white">Day{streak !== 1 && "s"}</p>
//                       <span className="mt-4 inline-block text-xs text-blue-400 hover:underline">
//                         View Weekly Progress
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Water Card */}
//               <GlowCard className="flex flex-col">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="font-semibold">Water Intake</h3>
//                   <LuDroplet className="text-blue-400" />
//                 </div>
//                 <div className="flex items-center gap-4 my-auto">
//                   <div className="relative">
//                     <CircleProgress percent={100} size={80} stroke={8} trackColor="rgba(59, 130, 246, 0.2)" />
//                     <div className="absolute inset-0">
//                       <CircleProgress percent={waterPct} size={80} stroke={8} barColor="#3b82f6" />
//                     </div>
//                     <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">
//                       {waterPct}%
//                     </div>
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-2xl font-bold">
//                       {waterMl}
//                       <span className="text-sm text-gray-400"> / {waterGoal}ml</span>
//                     </p>
//                     <div className="mt-2 flex gap-2">
//                       {[150, 250, 500].map((amt) => (
//                         <button key={amt} onClick={() => addWater(amt)} className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 transition-colors">
//                           <LuPlus size={12} />
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </GlowCard>

//               {/* Nutrition Card */}
//               <GlowCard className="flex flex-col">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="font-semibold">Nutrition</h3>
//                   <LuFlame className="text-orange-400" />
//                 </div>
//                 <div className="grid grid-cols-2 gap-3 my-auto">
//                   <StatCard icon={<LuFlame size={16} />} title="Calories" value={meal.calories} unit="kcal" colorClass="text-orange-400" bgColorClass="bg-orange-500/10" />
//                   <StatCard icon={<LuDumbbell size={16} />} title="Protein" value={meal.protein} unit="g" colorClass="text-emerald-400" bgColorClass="bg-emerald-500/10" />
//                   <StatCard icon={<div className="font-bold text-xs">F</div>} title="Fat" value={meal.fat} unit="g" colorClass="text-yellow-400" bgColorClass="bg-yellow-500/10" />
//                   <StatCard icon={<div className="font-bold text-xs">C</div>} title="Carbs" value={meal.carbs} unit="g" colorClass="text-sky-400" bgColorClass="bg-sky-500/10" />
//                 </div>
//                 <button onClick={quickAddMeal} className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors text-sm">
//                   <LuPlus /> Quick Add
//                 </button>
//               </GlowCard>
//             </div>

//             {/* Workout Section */}
//             <GlowCard>
//               <div className="flex items-center justify-between">
//                 <h3 className="font-semibold text-lg">Today’s Workout</h3>
//                 <Link to="/schedule" className="text-sm text-blue-400 hover:underline">
//                   View Schedule
//                 </Link>
//               </div>
//               {todayWorkout ? (
//                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Title</p>
//                     <p className="font-medium mt-1">{todayWorkout.title}</p>
//                   </div>
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Focus</p>
//                     <p className="font-medium mt-1">{todayWorkout.focus}</p>
//                   </div>
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Duration</p>
//                     <p className="font-medium mt-1">{todayWorkout.durationMin} min</p>
//                   </div>
//                   <div className="rounded-lg bg-gray-800 p-4">
//                     <p className="text-xs text-gray-400">Scheduled</p>
//                     <p className="font-medium mt-1">{todayWorkout.scheduledAt}</p>
//                   </div>
//                 </div>
//               ) : (
//                 <p className="text-sm text-gray-400 mt-4">No workout scheduled for today.</p>
//               )}
//               <div className="mt-5">
//                 <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform">
//                   <LuDumbbell /> Start Workout
//                 </button>
//               </div>
//             </GlowCard>
//           </div>
//         )}

//         {/* Other Sections */}
//         {active !== "dashboard" && (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fade-in">
//             <h2 className="text-xl font-semibold mb-4 text-white">
//               {menuItems.find((m) => m.id === active)?.label}
//             </h2>
//             <p className="text-gray-300">
//               This is the <span className="font-semibold text-purple-400">{active}</span> section content.
//             </p>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }


// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   LuDroplet,
//   LuFlame,
//   LuDumbbell,
//   LuTrendingUp,
//   LuGamepad2,
//   LuCamera,
//   LuListTodo,
//   LuUser,
//   LuLogOut,
//   LuTrash2,
//   LuPencil,
//   LuPlus,
//   LuX,
// } from "react-icons/lu";

// /* Mock user and API fetchers — replace with real context/services */
// const useUser = () => ({
//   id: "u_1",
//   name: "Alex Morgan",
//   email: "alex@example.com",
//   avatarUrl: "",
// });
// const fetchTodayWorkout = async () => ({
//   title: "Upper Body Strength",
//   durationMin: 45,
//   focus: "Chest/Back",
//   scheduledAt: "6:30 PM",
// });
// const fetchTodayQuote = async () => {
//   const quotes = [
//     { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
//     { q: "You don’t have to be extreme, just consistent.", a: "Unknown" },
//     { q: "Progress, not perfection.", a: "Unknown" },
//   ];
//   return quotes[Math.floor(Math.random() * quotes.length)];
// };

// /* Small circular progress component for the streak ring */
// function CircleProgress({
//   percent = 0,
//   size = 64,
//   stroke = 8,
//   trackColor = "rgba(255, 255, 255, 0.1)",
//   barColor = "#8b5cf6",
//   children,
// }) {
//   const r = (size - stroke) / 2;
//   const c = 2 * Math.PI * r;
//   const dash = c - (percent / 100) * c;
//   return (
//     <svg width={size} height={size} className="shrink-0">
//       <circle cx={size / 2} cy={size / 2} r={r} stroke={trackColor} strokeWidth={stroke} fill="none" />
//       <circle
//         cx={size / 2}
//         cy={size / 2}
//         r={r}
//         stroke={barColor}
//         strokeWidth={stroke}
//         fill="none"
//         strokeDasharray={c}
//         strokeDashoffset={dash}
//         strokeLinecap="round"
//         transform={`rotate(-90 ${size / 2} ${size / 2})`}
//         className="transition-all duration-500"
//       />
//       {children && (
//         <foreignObject x="0" y="0" width={size} height={size}>
//           <div className="w-full h-full flex items-center justify-center text-xs text-white">{children}</div>
//         </foreignObject>
//       )}
//     </svg>
//   );
// }

// const StatCard = ({ icon, title, value, unit, colorClass, bgColorClass }) => (
//   <div className={`rounded-xl p-4 text-center transition-all duration-300 ${bgColorClass}`}>
//     <div className={`mx-auto h-10 w-10 mb-2 rounded-full flex items-center justify-center ${colorClass}`}>{icon}</div>
//     <p className="text-lg font-bold text-white">
//       {value} <span className="text-sm font-normal text-gray-300">{unit}</span>
//     </p>
//     <p className="text-xs text-gray-400">{title}</p>
//   </div>
// );

// export default function UserDashboard() {
//   const user = useUser();
//   const navigate = useNavigate();
//   const [active, setActive] = useState("dashboard");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const menuItems = [
//     { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
//     { id: "pose", label: "Pose Detection", icon: LuCamera },
//     { id: "nutrition", label: "Nutrition", icon: LuFlame },
//     { id: "gamification", label: "Challenges", icon: LuGamepad2 },
//     { id: "workout", label: "Workouts", icon: LuDumbbell },
//     { id: "progress", label: "Progress", icon: LuListTodo },
//   ];

//   const [quote, setQuote] = useState({ q: "", a: "" });
//   useEffect(() => { (async () => setQuote(await fetchTodayQuote()))(); }, []);

//   const [showStreak, setShowStreak] = useState(false);
//   const [days, setDays] = useState([
//     { d: "Mon", done: true }, { d: "Tue", done: true }, { d: "Wed", done: false },
//     { d: "Thu", done: true }, { d: "Fri", done: true }, { d: "Sat", done: false },
//     { d: "Sun", done: false },
//   ]);
//   const streak = useMemo(() => {
//     let s = 0;
//     for (let i = days.length - 1; i >= 0; i--) { if (days[i].done) s++; else break; }
//     return s;
//   }, [days]);

//   const [meal, setMeal] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });
//   const [waterGoal, setWaterGoal] = useState(3500);
//   const [waterMl, setWaterMl] = useState(0);
//   const waterPct = useMemo(() => {
//     if (!waterGoal || waterGoal <= 0) return 0;
//     return Math.min(100, Math.round((waterMl / waterGoal) * 100));
//   }, [waterMl, waterGoal]);

//   const [todayWorkout, setTodayWorkout] = useState(null);
//   useEffect(() => { (async () => setTodayWorkout(await fetchTodayWorkout()))(); }, []);

//   const toggleDay = (idx) => setDays((arr) => arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)));
//   const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));
//   const quickAddMeal = () => setMeal((m) => ({ calories: m.calories + 450, protein: m.protein + 30, fat: m.fat + 12, carbs: m.carbs + 45 }));
//   const onLogout = () => navigate("/login");

//   const GlowCard = ({ children, className = "" }) => (
//     <div className={`relative bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:scale-[1.02] ${className}`}>
//       <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
//       <div className="relative p-5 h-full">{children}</div>
//     </div>
//   );

//   return (
//     <div className="flex h-screen bg-gray-900 text-white font-sans">
//       <aside className="w-64 bg-gray-800/80 backdrop-blur-sm p-5 flex flex-col border-r border-gray-700">
//         <div className="relative mb-8">
//           <button onClick={() => setShowProfileMenu((p) => !p)} className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center overflow-hidden">
//               {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" /> : <LuUser size={20} />}
//             </div>
//             <div>
//               <p className="text-sm font-semibold">{user.name}</p>
//               <p className="text-xs text-gray-400">{user.email}</p>
//             </div>
//           </button>
//           {showProfileMenu && (
//             <div className="absolute mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 animate-fade-in-down">
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuUser /> Profile</button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuPencil /> Update</button>
//               <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/20 transition-colors"><LuTrash2 /> Delete</button>
//             </div>
//           )}
//         </div>
//         <nav className="flex flex-col gap-2 flex-1">
//           {menuItems.map((item) => (
//             <button key={item.id} onClick={() => setActive(item.id)} aria-pressed={active === item.id}
//               className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 text-sm font-medium ${active === item.id ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30" : "text-gray-400 hover:bg-gray-700/50 hover:text-white"}`}>
//               <item.icon className="w-5 h-5" /><span>{item.label}</span>
//             </button>
//           ))}
//         </nav>
//         <div className="mt-auto">
//           <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors text-sm"><LuLogOut /> Logout</button>
//         </div>
//       </aside>

//       <main className="flex-1 p-8 overflow-y-auto">
//         <h1 className="text-3xl font-bold capitalize mb-8">{menuItems.find((m) => m.id === active)?.label}</h1>
//         {active === "dashboard" && (
//           <div className="space-y-8 animate-fade-in">
//             <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 rounded-2xl p-6 border border-purple-700/50 shadow-lg">
//               <p className="text-sm text-gray-300">Daily Motivation</p>
//               <p className="mt-2 text-xl font-semibold text-white">“{quote.q}”</p>
//               <p className="text-right text-sm text-gray-400">— {quote.a}</p>
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//               {/* === COMPACT STREAK CARD START === */}
//               <div className="relative w-80 h-80 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-5 flex justify-center items-center mx-auto">
//                 <div className="relative w-full h-full flex flex-col items-center justify-center">
//                   <div className={`text-center cursor-pointer transition-all duration-500 ${showStreak ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'}`} onClick={() => setShowStreak(true)}>
//                     <p className="text-gray-400 text-sm">Current Streak</p>
//                     <p className="text-7xl font-bold text-teal-400 my-2">{streak}</p>
//                     <p className="text-xl text-white">Day{streak !== 1 && "s"}</p>
//                     <span className="mt-4 inline-block text-sm text-blue-400 hover:underline">View Streak</span>
//                   </div>

//                   <div className={`absolute top-1/2 left-1/2 w-64 h-64 -mt-32 -ml-32 transition-all duration-500 ${showStreak ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
//                     {days.map((day, idx) => {
//                       const angle = (idx / days.length) * 360 - 90;
//                       return (
//                         <div key={idx} className="absolute w-16 h-16 top-1/2 left-1/2 -m-8"
//                           style={{ transform: `rotate(${angle}deg) translate(100px) rotate(${-angle}deg)`, transition: `transform 0.5s ${idx * 0.05}s` }}>
//                           <div className="flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-110" onClick={() => toggleDay(idx)}>
//                             <CircleProgress percent={day.done ? 100 : 5} size={60} stroke={6} barColor={day.done ? "#10b981" : "#4b5563"}>
//                               <span className={`text-sm font-bold ${day.done ? "text-emerald-400" : "text-gray-400"}`}>{day.d}</span>
//                             </CircleProgress>
//                           </div>
//                         </div>
//                       );
//                     })}
//                     <button onClick={() => setShowStreak(false)} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-gray-900 rounded-full p-2 hover:bg-gray-700 transition"><LuX className="text-white" /></button>
//                   </div>
//                 </div>
//               </div>
//               {/* === COMPACT STREAK CARD END === */}
              
//               <GlowCard>
//                 <div className="flex flex-col h-full">
//                   <div className="flex items-center justify-between mb-4"><h3 className="font-semibold">Water Intake</h3><LuDroplet className="text-blue-400" /></div>
//                   <div className="flex items-center gap-4 my-auto">
//                     <div className="relative"><CircleProgress percent={100} size={80} stroke={8} trackColor="rgba(59, 130, 246, 0.2)" /><div className="absolute inset-0"><CircleProgress percent={waterPct} size={80} stroke={8} barColor="#3b82f6" /></div><div className="absolute inset-0 flex items-center justify-center text-lg font-bold">{waterPct}%</div></div>
//                     <div className="flex-1">
//                       <p className="text-2xl font-bold">{waterMl}<span className="text-sm text-gray-400"> / {waterGoal}ml</span></p>
//                       <div className="mt-2 flex gap-2">{[150, 250, 500].map((amt) => (<button key={amt} onClick={() => addWater(amt)} className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 transition-colors"><LuPlus size={12} /></button>))}</div>
//                     </div>
//                   </div>
//                 </div>
//               </GlowCard>
              
//               <GlowCard>
//                 <div className="flex flex-col h-full">
//                   <div className="flex items-center justify-between mb-4"><h3 className="font-semibold">Nutrition</h3><LuFlame className="text-orange-400" /></div>
//                   <div className="grid grid-cols-2 gap-3 my-auto">
//                     <StatCard icon={<LuFlame size={16} />} title="Calories" value={meal.calories} unit="kcal" colorClass="text-orange-400" bgColorClass="bg-orange-500/10" />
//                     <StatCard icon={<LuDumbbell size={16} />} title="Protein" value={meal.protein} unit="g" colorClass="text-emerald-400" bgColorClass="bg-emerald-500/10" />
//                     <StatCard icon={<div className="font-bold text-xs">F</div>} title="Fat" value={meal.fat} unit="g" colorClass="text-yellow-400" bgColorClass="bg-yellow-500/10" />
//                     <StatCard icon={<div className="font-bold text-xs">C</div>} title="Carbs" value={meal.carbs} unit="g" colorClass="text-sky-400" bgColorClass="bg-sky-500/10" />
//                   </div>
//                   <button onClick={quickAddMeal} className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors text-sm"><LuPlus /> Quick Add</button>
//                 </div>
//               </GlowCard>
//             </div>
            
//             <GlowCard>
//               <div className="flex items-center justify-between"><h3 className="font-semibold text-lg">Today’s Workout</h3><Link to="/schedule" className="text-sm text-blue-400 hover:underline">View Schedule</Link></div>
//               {todayWorkout ? (
//                 <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Title</p><p className="font-medium mt-1">{todayWorkout.title}</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Focus</p><p className="font-medium mt-1">{todayWorkout.focus}</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Duration</p><p className="font-medium mt-1">{todayWorkout.durationMin} min</p></div>
//                   <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Scheduled</p><p className="font-medium mt-1">{todayWorkout.scheduledAt}</p></div>
//                 </div>
//               ) : <p className="text-sm text-gray-400 mt-4">No workout scheduled for today.</p>}
//               <div className="mt-5"><button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"><LuDumbbell /> Start Workout</button></div>
//             </GlowCard>
//           </div>
//         )}
//         {active !== "dashboard" && (
//           <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fade-in">
//             <h2 className="text-xl font-semibold mb-4 text-white">{menuItems.find((m) => m.id === active)?.label}</h2>
//             <p className="text-gray-300">This is the <span className="font-semibold text-purple-400">{active}</span> section content.</p>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LuDroplet,
  LuFlame,
  LuDumbbell,
  LuTrendingUp,
  LuGamepad2,
  LuCamera,
  LuListTodo,
  LuUser,
  LuLogOut,
  LuTrash2,
  LuPencil,
  LuPlus,
  LuX,
  LuSettings,
  LuRotateCcw,
} from "react-icons/lu";

/* Mock user and API fetchers — replace with real context/services */
const useUser = () => ({
  id: "u_1",
  name: "Alex Morgan",
  email: "alex@example.com",
  avatarUrl: "",
});

const fetchTodayWorkout = async () => ({
  title: "Upper Body Strength",
  durationMin: 45,
  focus: "Chest/Back",
  scheduledAt: "6:30 PM",
});

const fetchTodayQuote = async () => {
  const quotes = [
    { q: "The only bad workout is the one that didn't happen.", a: "Unknown" },
    { q: "You don't have to be extreme, just consistent.", a: "Unknown" },
    { q: "Progress, not perfection.", a: "Unknown" },
  ];
  return quotes[Math.floor(Math.random() * quotes.length)];
};

/* Small circular progress component for the streak ring */
function CircleProgress({
  percent = 0,
  size = 64,
  stroke = 8,
  trackColor = "rgba(255, 255, 255, 0.1)",
  barColor = "#8b5cf6",
  children,
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = c - (percent / 100) * c;
  return (
    <svg width={size} height={size} className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} stroke={trackColor} strokeWidth={stroke} fill="none" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={barColor}
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={dash}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        className="transition-all duration-500"
      />
      {children && (
        <foreignObject x="0" y="0" width={size} height={size}>
          <div className="w-full h-full flex items-center justify-center text-xs text-white">{children}</div>
        </foreignObject>
      )}
    </svg>
  );
}

const StatCard = ({ icon, title, value, unit, colorClass, bgColorClass }) => (
  <div className={`rounded-xl p-4 text-center transition-all duration-300 ${bgColorClass}`}>
    <div className={`mx-auto h-10 w-10 mb-2 rounded-full flex items-center justify-center ${colorClass}`}>{icon}</div>
    <p className="text-lg font-bold text-white">
      {value} <span className="text-sm font-normal text-gray-300">{unit}</span>
    </p>
    <p className="text-xs text-gray-400">{title}</p>
  </div>
);

export default function UserDashboard() {
  const user = useUser();
  const navigate = useNavigate();
  const [active, setActive] = useState("dashboard");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LuTrendingUp },
    { id: "pose", label: "Pose Detection", icon: LuCamera },
    { id: "nutrition", label: "Nutrition", icon: LuFlame },
    { id: "gamification", label: "Challenges", icon: LuGamepad2 },
    { id: "workout", label: "Workouts", icon: LuDumbbell },
    { id: "progress", label: "Progress", icon: LuListTodo },
  ];

  const [quote, setQuote] = useState({ q: "", a: "" });
  useEffect(() => { 
    (async () => setQuote(await fetchTodayQuote()))(); 
  }, []);

  const [showStreak, setShowStreak] = useState(false);
  const [days, setDays] = useState([
    { d: "Mon", done: true }, 
    { d: "Tue", done: true }, 
    { d: "Wed", done: true },
    { d: "Thu", done: false }, 
    { d: "Fri", done: false }, 
    { d: "Sat", done: false },
    { d: "Sun", done: false },
  ]);

  // Enhanced streak calculation - finds the current active streak
  const streak = useMemo(() => {
    const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
    const dayOrder = [1, 2, 3, 4, 5, 6, 0]; // Mon, Tue, Wed, Thu, Fri, Sat, Sun
    const todayIndex = dayOrder.indexOf(today);
    
    let currentStreak = 0;
    
    // Count backwards from today to find current streak
    for (let i = 0; i <= todayIndex; i++) {
      const dayIndex = (todayIndex - i + days.length) % days.length;
      if (days[dayIndex].done) {
        currentStreak++;
      } else {
        break;
      }
    }
    
    return currentStreak;
  }, [days]);

  const [meal, setMeal] = useState({ calories: 0, protein: 0, fat: 0, carbs: 0 });
  
  // Water tracking with goal management
  const [waterGoal, setWaterGoal] = useState(3500);
  const [waterMl, setWaterMl] = useState(0);
  const [showWaterSettings, setShowWaterSettings] = useState(false);
  const [tempGoal, setTempGoal] = useState(waterGoal);
  
  const waterPct = useMemo(() => {
    if (!waterGoal || waterGoal <= 0) return 0;
    return Math.min(100, Math.round((waterMl / waterGoal) * 100));
  }, [waterMl, waterGoal]);

  const [todayWorkout, setTodayWorkout] = useState(null);
  useEffect(() => { 
    (async () => setTodayWorkout(await fetchTodayWorkout()))(); 
  }, []);

  // Enhanced functions
  const toggleDay = (idx) => {
    setDays((arr) => arr.map((it, i) => (i === idx ? { ...it, done: !it.done } : it)));
  };

  const addWater = (amt) => setWaterMl((v) => Math.max(0, v + amt));
  
  const resetWater = () => setWaterMl(0);
  
  const saveWaterGoal = () => {
    setWaterGoal(tempGoal);
    setShowWaterSettings(false);
  };
  
  const resetWaterGoal = () => {
    setWaterGoal(3500);
    setTempGoal(3500);
    setShowWaterSettings(false);
  };

  const quickAddMeal = () => setMeal((m) => ({ 
    calories: m.calories + 450, 
    protein: m.protein + 30, 
    fat: m.fat + 12, 
    carbs: m.carbs + 45 
  }));

  const onLogout = () => navigate("/login");

  const GlowCard = ({ children, className = "" }) => (
    <div className={`relative bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:scale-[1.02] ${className}`}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl opacity-0 hover:opacity-75 transition-opacity duration-300 blur"></div>
      <div className="relative p-5 h-full">{children}</div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-900 text-white font-sans">
      <aside className="w-64 bg-gray-800/80 backdrop-blur-sm p-5 flex flex-col border-r border-gray-700">
        <div className="relative mb-8">
          <button onClick={() => setShowProfileMenu((p) => !p)} className="flex items-center gap-3 w-full text-left p-2 rounded-lg hover:bg-gray-700/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center overflow-hidden">
              {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" /> : <LuUser size={20} />}
            </div>
            <div>
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-gray-400">{user.email}</p>
            </div>
          </button>
          {showProfileMenu && (
            <div className="absolute mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-20 animate-fade-in-down">
              <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuUser /> Profile</button>
              <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-purple-600/50 hover:text-white transition-colors"><LuPencil /> Update</button>
              <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/20 transition-colors"><LuTrash2 /> Delete</button>
            </div>
          )}
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          {menuItems.map((item) => (
            <button key={item.id} onClick={() => setActive(item.id)} aria-pressed={active === item.id}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-300 text-sm font-medium ${active === item.id ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/30" : "text-gray-400 hover:bg-gray-700/50 hover:text-white"}`}>
              <item.icon className="w-5 h-5" /><span>{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="mt-auto">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-700/50 hover:text-white transition-colors text-sm"><LuLogOut /> Logout</button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold capitalize mb-8">{menuItems.find((m) => m.id === active)?.label}</h1>
        {active === "dashboard" && (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-purple-800/50 to-indigo-800/50 rounded-2xl p-6 border border-purple-700/50 shadow-lg">
              <p className="text-sm text-gray-300">Daily Motivation</p>
              <p className="mt-2 text-xl font-semibold text-white">"{quote.q}"</p>
              <p className="text-right text-sm text-gray-400">— {quote.a}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Enhanced Streak Card */}
              <div className="relative w-80 h-80 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-5 flex justify-center items-center mx-auto">
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <div className={`text-center cursor-pointer transition-all duration-500 ${showStreak ? 'opacity-0 scale-75 pointer-events-none' : 'opacity-100 scale-100'}`} onClick={() => setShowStreak(true)}>
                    <p className="text-gray-400 text-sm">Current Streak</p>
                    <p className="text-7xl font-bold text-teal-400 my-2">{streak}</p>
                    <p className="text-xl text-white">Day{streak !== 1 && "s"}</p>
                    <span className="mt-4 inline-block text-sm text-blue-400 hover:underline">View Streak</span>
                  </div>

                  <div className={`absolute top-1/2 left-1/2 w-64 h-64 -mt-32 -ml-32 transition-all duration-500 ${showStreak ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
                    {days.map((day, idx) => {
                      const angle = (idx / days.length) * 360 - 90;
                      return (
                        <div key={idx} className="absolute w-16 h-16 top-1/2 left-1/2 -m-8"
                          style={{ transform: `rotate(${angle}deg) translate(100px) rotate(${-angle}deg)`, transition: `transform 0.5s ${idx * 0.05}s` }}>
                          <div className="flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-110" onClick={() => toggleDay(idx)}>
                            <CircleProgress percent={day.done ? 100 : 5} size={60} stroke={6} barColor={day.done ? "#10b981" : "#4b5563"}>
                              <span className={`text-sm font-bold ${day.done ? "text-emerald-400" : "text-gray-400"}`}>{day.d}</span>
                            </CircleProgress>
                          </div>
                        </div>
                      );
                    })}
                    <button onClick={() => setShowStreak(false)} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-gray-900 rounded-full p-2 hover:bg-gray-700 transition"><LuX className="text-white" /></button>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Water Card with Goal Management */}
              <GlowCard>
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Water Intake</h3>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setShowWaterSettings(!showWaterSettings)} 
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <LuSettings size={16} />
                      </button>
                      <LuDroplet className="text-blue-400" />
                    </div>
                  </div>
                  
                  {showWaterSettings && (
                    <div className="mb-4 p-3 bg-gray-700/50 rounded-lg">
                      <p className="text-xs text-gray-400 mb-2">Daily Goal (ml)</p>
                      <input 
                        type="number" 
                        value={tempGoal} 
                        onChange={(e) => setTempGoal(Number(e.target.value))}
                        className="w-full p-2 bg-gray-800 rounded text-sm"
                        min="500"
                        max="10000"
                        step="250"
                      />
                      <div className="flex gap-2 mt-2">
                        <button 
                          onClick={saveWaterGoal}
                          className="flex-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 rounded text-xs transition-colors"
                        >
                          Save
                        </button>
                        <button 
                          onClick={resetWaterGoal}
                          className="px-3 py-1 bg-gray-600 hover:bg-gray-500 rounded text-xs transition-colors"
                        >
                          <LuRotateCcw size={12} />
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-4 my-auto">
                    <div className="relative">
                      <CircleProgress percent={100} size={80} stroke={8} trackColor="rgba(59, 130, 246, 0.2)" />
                      <div className="absolute inset-0">
                        <CircleProgress percent={waterPct} size={80} stroke={8} barColor="#3b82f6" />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">{waterPct}%</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-2xl font-bold">{waterMl}<span className="text-sm text-gray-400"> / {waterGoal}ml</span></p>
                      <div className="mt-2 flex gap-2">
                        {[150, 250, 500].map((amt) => (
                          <button 
                            key={amt} 
                            onClick={() => addWater(amt)} 
                            className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/40 transition-colors text-xs"
                          >
                            +{amt}
                          </button>
                        ))}
                        <button 
                          onClick={resetWater} 
                          className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 transition-colors"
                        >
                          <LuRotateCcw size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </GlowCard>
              
              <GlowCard>
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4"><h3 className="font-semibold">Nutrition</h3><LuFlame className="text-orange-400" /></div>
                  <div className="grid grid-cols-2 gap-3 my-auto">
                    <StatCard icon={<LuFlame size={16} />} title="Calories" value={meal.calories} unit="kcal" colorClass="text-orange-400" bgColorClass="bg-orange-500/10" />
                    <StatCard icon={<LuDumbbell size={16} />} title="Protein" value={meal.protein} unit="g" colorClass="text-emerald-400" bgColorClass="bg-emerald-500/10" />
                    <StatCard icon={<div className="font-bold text-xs">F</div>} title="Fat" value={meal.fat} unit="g" colorClass="text-yellow-400" bgColorClass="bg-yellow-500/10" />
                    <StatCard icon={<div className="font-bold text-xs">C</div>} title="Carbs" value={meal.carbs} unit="g" colorClass="text-sky-400" bgColorClass="bg-sky-500/10" />
                  </div>
                  <button onClick={quickAddMeal} className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 transition-colors text-sm"><LuPlus /> Quick Add</button>
                </div>
              </GlowCard>
            </div>
            
            {/* Today's Workout - No Glow Effect */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">Today's Workout</h3>
                <Link to="/schedule" className="text-sm text-blue-400 hover:underline">View Schedule</Link>
              </div>
              {todayWorkout ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Title</p><p className="font-medium mt-1">{todayWorkout.title}</p></div>
                  <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Focus</p><p className="font-medium mt-1">{todayWorkout.focus}</p></div>
                  <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Duration</p><p className="font-medium mt-1">{todayWorkout.durationMin} min</p></div>
                  <div className="rounded-lg bg-gray-800 p-4"><p className="text-xs text-gray-400">Scheduled</p><p className="font-medium mt-1">{todayWorkout.scheduledAt}</p></div>
                </div>
              ) : <p className="text-sm text-gray-400 mt-4">No workout scheduled for today.</p>}
              <div className="mt-5">
                <button className="inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform">
                  <LuDumbbell /> Start Workout
                </button>
              </div>
            </div>
          </div>
        )}
        {active !== "dashboard" && (
          <div className="bg-gray-800/50 border border-gray-700 shadow-lg rounded-2xl p-8 animate-fade-in">
            <h2 className="text-xl font-semibold mb-4 text-white">{menuItems.find((m) => m.id === active)?.label}</h2>
            <p className="text-gray-300">This is the <span className="font-semibold text-purple-400">{active}</span> section content.</p>
          </div>
        )}
      </main>
    </div>
  );
}
