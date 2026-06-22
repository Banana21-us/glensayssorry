"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { renderCanvas } from "@/components/ui/canvas";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, UtensilsCrossed, Calendar, Sparkles, PartyPopper } from "lucide-react";

export function DinnerInvitation() {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const [sending, setSending] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const buttonAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    renderCanvas();
  }, []);

  const dodgeNo = useCallback(() => {
    // Constrain dodge range to viewport so it doesn't fly off-screen on mobile
    const vw = window.innerWidth;
    const maxX = Math.min(120, vw * 0.3);
    const maxY = Math.min(100, 80);
    const newX = (Math.random() - 0.5) * maxX * 2;
    const newY = (Math.random() - 0.5) * maxY * 2;
    setNoPos({ x: newX, y: newY });
    setNoCount((c) => c + 1);
  }, []);

  const noMessages = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "You're missing out!",
    "Don't do this 😢",
    "Please? 🥺",
    "Pretty please?",
    "I'll be sad 😭",
  ];

  const handleYes = async () => {
    setSending(true);
    try {
      await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Jodi said YES! She would love to have dinner with you at K Flavors Buffet, Legarda, Baguio City! 🎉",
        }),
      });
    } catch {
      // still show success animation
    }
    setAccepted(true);
    setSending(false);
  };

  return (
    <section id="home" className="safe-h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="invite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="safe-h-screen relative z-10 flex flex-col items-center px-3 pt-safe-top pb-safe-bottom text-center sm:px-4 sm:justify-center"
            style={{ overflowY: "auto", WebkitOverflowScrolling: "touch" }}
          >
            {/* Floating hearts decoration - hidden on very small screens */}
            <motion.div
              className="absolute top-10 left-4 text-pink-400/30 hidden sm:block"
              animate={{ y: [-10, 10, -10], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Heart className="h-8 w-8 fill-current" />
            </motion.div>
            <motion.div
              className="absolute top-20 right-4 text-rose-400/30 hidden sm:block"
              animate={{ y: [10, -10, 10], rotate: [0, -10, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Heart className="h-6 w-6 fill-current" />
            </motion.div>
            <motion.div
              className="absolute bottom-32 left-6 text-pink-300/20 hidden sm:block"
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Sparkles className="h-10 w-10" />
            </motion.div>
            <motion.div
              className="absolute bottom-40 right-4 text-rose-300/20 hidden sm:block"
              animate={{ y: [15, -15, 15] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <Sparkles className="h-7 w-7" />
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-4 mt-6 sm:mb-6 sm:mt-10 md:mb-4 md:mt-20"
            >
              <div className="relative flex items-center gap-1.5 rounded-full border border-pink-200/50 bg-pink-50/80 px-3 py-1 text-[10px] leading-6 text-pink-600 backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs dark:border-pink-800/50 dark:bg-pink-950/50 dark:text-pink-300">
                <Heart className="h-3 w-3 flex-shrink-0 fill-current sm:h-3.5 sm:w-3.5" />
                <span className="whitespace-nowrap">You&apos;re Invited to Something Special</span>
                <Sparkles className="h-3 w-3 flex-shrink-0 sm:h-3.5 sm:w-3.5" />
              </div>
            </motion.div>

            {/* Main Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
              className="mb-6 mt-2 w-full max-w-3xl sm:mb-10 sm:mt-4 md:mt-6"
            >
              <div className="px-1 sm:px-2">
                <div className="relative mx-auto h-full rounded-2xl border border-pink-200/60 bg-white/80 p-5 shadow-2xl shadow-pink-100/50 backdrop-blur-md sm:p-8 md:px-16 md:py-16 dark:border-pink-800/40 dark:bg-gray-950/80 dark:shadow-pink-900/20">
                  {/* Corner decorations */}
                  <Heart className="absolute -left-2 -top-2 h-4 w-4 fill-pink-400 text-pink-400 sm:-left-3 sm:-top-3 sm:h-6 sm:w-6" />
                  <Heart className="absolute -bottom-2 -left-2 h-4 w-4 fill-pink-400 text-pink-400 sm:-bottom-3 sm:-left-3 sm:h-6 sm:w-6" />
                  <Heart className="absolute -right-2 -top-2 h-4 w-4 fill-pink-400 text-pink-400 sm:-right-3 sm:-top-3 sm:h-6 sm:w-6" />
                  <Heart className="absolute -bottom-2 -right-2 h-4 w-4 fill-pink-400 text-pink-400 sm:-bottom-3 sm:-right-3 sm:h-6 sm:w-6" />

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <p className="mb-1 text-[10px] font-medium uppercase tracking-widest text-pink-400 sm:mb-2 sm:text-sm">
                      A Special Evening Awaits
                    </p>
                    <h1 className="mb-1 text-3xl font-bold tracking-tight text-gray-900 sm:mb-2 sm:text-4xl md:text-6xl lg:text-7xl dark:text-white">
                      Dear{" "}
                      <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 bg-clip-text text-transparent">
                        Jodi
                      </span>
                    </h1>
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <p className="mx-auto mt-3 max-w-lg text-sm text-gray-600 sm:mt-6 sm:text-lg md:text-xl dark:text-gray-300">
                      You are cordially invited to a dinner with me
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.0 }}
                    className="mx-auto mt-4 max-w-md space-y-2.5 sm:mt-8 sm:space-y-4"
                  >
                    <div className="flex items-center gap-2.5 rounded-xl bg-pink-50/80 p-3 sm:justify-center sm:gap-3 sm:p-4 dark:bg-pink-950/30">
                      <UtensilsCrossed className="h-5 w-5 flex-shrink-0 text-pink-500 sm:h-6 sm:w-6" />
                      <div className="text-left">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-pink-400 sm:text-xs">
                          Restaurant
                        </p>
                        <p className="text-base font-semibold text-gray-800 sm:text-lg dark:text-white">
                          K Flavors Buffet
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl bg-pink-50/80 p-3 sm:justify-center sm:gap-3 sm:p-4 dark:bg-pink-950/30">
                      <MapPin className="h-5 w-5 flex-shrink-0 text-pink-500 sm:h-6 sm:w-6" />
                      <div className="text-left">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-pink-400 sm:text-xs">
                          Location
                        </p>
                        <p className="text-base font-semibold text-gray-800 sm:text-lg dark:text-white">
                          Legarda, Baguio City
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 rounded-xl bg-pink-50/80 p-3 sm:justify-center sm:gap-3 sm:p-4 dark:bg-pink-950/30">
                      <Calendar className="h-5 w-5 flex-shrink-0 text-pink-500 sm:h-6 sm:w-6" />
                      <div className="text-left">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-pink-400 sm:text-xs">
                          When
                        </p>
                        <p className="text-base font-semibold text-gray-800 sm:text-lg dark:text-white">
                          Whenever you say yes ❤️
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Pulse dot */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-4 flex items-center justify-center gap-1 sm:mt-6"
                  >
                    <span className="relative flex h-3 w-3 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-500 opacity-75"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500"></span>
                    </span>
                    <p className="text-[10px] font-medium text-pink-500 sm:text-xs">Awaiting your response</p>
                  </motion.div>
                </div>
              </div>

              {/* Question */}
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="mt-6 text-lg font-semibold text-gray-800 sm:mt-10 sm:text-2xl md:text-3xl dark:text-white"
              >
                Would you like to have dinner with me? 💕
              </motion.h2>

              {/* Buttons */}
              <motion.div
                ref={buttonAreaRef}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="relative mx-auto mt-6 w-full overflow-hidden sm:mt-8"
                style={{ height: "160px" }}
              >
                {/* Yes button - centered left */}
                <div className="absolute left-1/2 top-1/2 -translate-y-1/2" style={{ transform: "translate(-110%, -50%)" }}>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant="default"
                      size="lg"
                      onClick={handleYes}
                      disabled={sending}
                      className="bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-5 text-sm font-semibold text-white shadow-lg shadow-pink-500/30 hover:from-pink-600 hover:to-rose-600 hover:shadow-xl hover:shadow-pink-500/40 sm:px-10 sm:py-6 sm:text-lg"
                    >
                      {sending ? (
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="inline-block"
                        >
                          💕
                        </motion.span>
                      ) : (
                        <>
                          <Heart className="mr-1.5 h-4 w-4 fill-current sm:mr-2 sm:h-5 sm:w-5" />
                          Yes, I&apos;d love to!
                        </>
                      )}
                    </Button>
                  </motion.div>
                </div>

                {/* No button - absolute positioned, moves within container */}
                <motion.div
                  className="absolute left-1/2 top-1/2"
                  initial={{ x: "10%", y: "-50%" }}
                  animate={{ x: noPos.x + 10, y: noPos.y - 20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onHoverStart={dodgeNo}
                  style={{ touchAction: "none" }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-gray-300 px-6 py-5 text-sm text-gray-400 sm:px-10 sm:py-6 sm:text-lg dark:border-gray-700 dark:text-gray-500"
                    onMouseEnter={dodgeNo}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      dodgeNo();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      dodgeNo();
                    }}
                  >
                    {noMessages[Math.min(noCount, noMessages.length - 1)]}
                  </Button>
                </motion.div>
              </motion.div>

              {noCount >= 3 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-3 text-xs text-pink-400 sm:mt-4 sm:text-sm"
                >
                  Hint: The &quot;No&quot; button doesn&apos;t want to be clicked 😏
                </motion.p>
              )}

              {/* Bottom spacer for mobile scroll */}
              <div className="h-8 sm:h-0" />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="safe-h-screen relative z-10 flex flex-col items-center justify-center px-4 pb-safe-bottom pt-safe-top text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <PartyPopper className="mx-auto h-14 w-14 text-pink-500 sm:h-20 sm:w-20" />
            </motion.div>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-4xl font-bold sm:mt-8 sm:text-5xl md:text-7xl"
            >
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 bg-clip-text text-transparent">
                Yay! 🎉
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-4 max-w-sm text-base text-gray-600 sm:mt-6 sm:max-w-md sm:text-xl dark:text-gray-300"
            >
              Can&apos;t wait to see you at K Flavors Buffet, Jodi! It&apos;s going to be an amazing evening together! 💕
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mx-4 mt-6 rounded-2xl border border-pink-200/60 bg-white/80 p-5 shadow-xl backdrop-blur-sm sm:mt-8 sm:p-8 dark:border-pink-800/40 dark:bg-gray-950/80"
            >
              <p className="text-base font-semibold text-gray-800 sm:text-lg dark:text-white">
                📍 K Flavors Buffet, Legarda, Baguio City
              </p>
              <p className="mt-2 text-pink-500">See you soon! ❤️</p>
            </motion.div>

            {/* Floating celebration hearts */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-pink-400"
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 0,
                  scale: 0,
                }}
                animate={{
                  x: (Math.random() - 0.5) * Math.min(400, window?.innerWidth * 0.8 || 300),
                  y: -Math.random() * 300 - 50,
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  delay: 0.3 + i * 0.2,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 3,
                }}
              >
                <Heart className="h-5 w-5 fill-current sm:h-6 sm:w-6" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <canvas
        className="pointer-events-none absolute inset-0 mx-auto"
        id="canvas"
      ></canvas>
    </section>
  );
}
