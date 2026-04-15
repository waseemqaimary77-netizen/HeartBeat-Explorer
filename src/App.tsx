/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Info, GraduationCap } from "lucide-react";

// Realistic Human Heart SVG Component
const RealisticHeart = ({ className, phase }: { className?: string; phase: "entering" | "pumping" }) => (
  <svg 
    viewBox="0 0 200 200" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Main body of the heart */}
    <path d="M100 180c-15-5-40-30-55-60-15-25-20-50-10-70 10-20 35-30 55-25 5 2 10 5 15 10V20c0-5 5-10 10-10s10 5 10 10v25c5-5 10-8 15-10 20-5 45 5 55 25 10 20 5 45-10 70-15 30-40 55-55 60z" />
    
    {/* Superior Vena Cava */}
    <path d="M75 35v-15c0-5 5-10 10-10s10 5 10 10v15" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    
    {/* Aorta Arch */}
    <path d="M110 30c10-5 25-5 35 5s10 25 0 35" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    
    {/* Pulmonary Artery */}
    <path d="M90 60c-10 0-20 5-25 15" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    
    {/* Veins/Arteries details */}
    <path d="M100 90c8 15 20 25 35 30" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
    <path d="M85 110c-8 15-20 25-30 30" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" />
    <path d="M110 75c5 10 10 20 10 30" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function App() {
  const [phase, setPhase] = useState<"entering" | "pumping">("entering");

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase((prev) => (prev === "entering" ? "pumping" : "entering"));
    }, 1200); // Matched to theme animation duration
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#f0f7ff] text-[#2b2d42] font-['Segoe_UI',_Tahoma,_Geneva,_Verdana,_sans-serif] selection:bg-[#ff8fa3] dir-rtl" dir="rtl">
      {/* Header - Vibrant Palette Style */}
      <header className="py-6 px-4 text-center bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
        <h1 className="text-3xl font-bold text-[#ff4d6d] m-0">رحلة الدم: محاكاة عمل القلب</h1>
        <p className="text-slate-500 mt-2 max-w-2xl mx-auto text-sm">
          تعرف على كيفية عمل القلب في ضخ الدم إلى جميع أنحاء الجسم من خلال هذه المحاكاة البسيطة.
        </p>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Simulation Section - Vibrant Palette Style */}
        <section className="relative flex flex-col items-center justify-center py-16 bg-transparent overflow-hidden">
          {/* Heart Animation */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative w-[300px] h-[300px] flex items-center justify-center">
              <motion.div
                animate={{
                  scale: phase === "entering" ? [1, 1.15, 1] : [1, 1.2, 1],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <RealisticHeart 
                  phase={phase}
                  className={`w-[200px] h-[200px] transition-colors duration-500 drop-shadow-[0_0_40px_rgba(255,77,109,0.4)] ${phase === "entering" ? "text-[#ff8fa3]" : "text-[#ff4d6d]"}`}
                />
                
                {/* Blood flow indicators */}
                <AnimatePresence mode="wait">
                  {phase === "entering" ? (
                    <motion.div
                      key="entering-arrows"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center">
                        <motion.div 
                          animate={{ y: [0, 15, 0] }} 
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="w-1.5 h-10 bg-[#0077b6] rounded-full mb-1"
                        />
                        <span className="text-[10px] font-bold text-[#0077b6] uppercase tracking-widest">دم غير مؤكسج</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pumping-arrows"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <div className="absolute -right-20 top-1/2 -translate-y-1/2 flex items-center">
                        <motion.div 
                          animate={{ x: [0, 15, 0] }} 
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="h-1.5 w-16 bg-[#ff4d6d] rounded-full ml-2"
                        />
                      </div>
                      <div className="absolute -left-20 top-1/2 -translate-y-1/2 flex items-center">
                        <motion.div 
                          animate={{ x: [0, -15, 0] }} 
                          transition={{ repeat: Infinity, duration: 1 }}
                          className="h-1.5 w-16 bg-[#ff4d6d] rounded-full mr-2"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Status Text - Vibrant Palette Style */}
            <div className="mt-8 h-10 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <p className="text-2xl font-bold text-[#2b2d42]">
                    {phase === "entering" ? "الدم يدخل إلى القلب الآن..." : "القلب يتقلص ويضخ الدم للجسم!"}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Information Section - Vibrant Palette Grid Style */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
          <div className="bg-white p-6 rounded-2xl border-b-4 border-[#ff4d6d] shadow-[0_4px_6px_rgba(0,0,0,0.02)] text-center">
            <div className="flex justify-center mb-3 text-[#ff4d6d]">
              <Info size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#ff4d6d] mb-2">وظيفة القلب</h3>
            <p className="text-sm text-[#2b2d42] leading-relaxed">
              يعمل القلب كمضخة عضلية تدفع الدم المحمل بالأكسجين والغذاء إلى جميع خلايا الجسم.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-b-4 border-[#ff4d6d] shadow-[0_4px_6px_rgba(0,0,0,0.02)] text-center">
            <div className="flex justify-center mb-3 text-[#ff4d6d]">
              <HeartIcon size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#ff4d6d] mb-2">الدورة الدموية</h3>
            <p className="text-sm text-[#2b2d42] leading-relaxed">
              يدخل الدم غير المؤكسج للجانب الأيمن، بينما يضخ الجانب الأيسر الدم النقي للجسم.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-b-4 border-[#ff4d6d] shadow-[0_4px_6px_rgba(0,0,0,0.02)] text-center">
            <div className="flex justify-center mb-3 text-[#ff4d6d]">
              <ActivityIcon size={24} />
            </div>
            <h3 className="text-lg font-bold text-[#ff4d6d] mb-2">عدد النبضات</h3>
            <p className="text-sm text-[#2b2d42] leading-relaxed">
              ينبض قلب الإنسان الطبيعي حوالي 70-80 نبضة في الدقيقة الواحدة في وقت الراحة.
            </p>
          </div>
        </section>

        {/* Credits Section - Vibrant Palette Footer Style */}
        <footer className="mt-12 py-4 px-10 bg-white border-t border-[#eee] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-[#666]">
            تم الإنشاء بواسطة: <b className="text-[#2b2d42]">وسيم قيمري</b> و <b className="text-[#2b2d42]">يزن مطر</b>
          </div>
          
          <div className="flex items-center gap-2 text-[#0077b6] font-bold">
            <GraduationCap size={18} />
            <span>بإشراف معلمة المادة: أ. حنين</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

// Helper icons
function HeartIcon({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>;
}

function ActivityIcon({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>;
}
