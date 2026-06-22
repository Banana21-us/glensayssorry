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
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    renderCanvas();
  }, []);

  const dodgeNo = useCallback(() => {
    const maxX = 200;
    const maxY = 150;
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
    <section id="home" className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="invite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center"
          >
            {/* Floating hearts decoration */}
            <motion.div
              className="absolute top-10 left-10 text-pink-400/30"
              animate={{ y: [-10, 10, -10], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Heart className="h-8 w-8 fill-current" />
            </motion.div>
            <motion.div
              className="absolute top-20 right-16 text-rose-400/30"
              animate={{ y: [10, -10, 10], rotate: [0, -10, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Heart className="h-6 w-6 fill-current" />
            </motion.div>
            <motion.div
              className="absolute bottom-32 left-20 text-pink-300/20"
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, repeat: Infinity }}
            >
              <Sparkles className="h-10 w-10" />
            </motion.div>
            <motion.div
              className="absolute bottom-40 right-10 text-rose-300/20"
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
              className="mb-6 mt-10 sm:justify-center md:mb-4 md:mt-20"
            >
              <div className="relative flex items-center gap-2 whitespace-nowrap rounded-full border border-pink-200/50 bg-pink-50/80 px-4 py-1.5 text-xs leading-6 text-pink-600 backdrop-blur-sm dark:border-pink-800/50 dark:bg-pink-950/50 dark:text-pink-300">
                <Heart className="h-3.5 w-3.5 fill-current" />
                You&apos;re Invited to Something Special
                <Sparkles className="h-3.5 w-3.5" />
              </div>
            </motion.div>

            {/* Main Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
              className="mb-10 mt-4 md:mt-6"
            >
              <div className="px-2">
                <div className="relative mx-auto h-full max-w-3xl rounded-2xl border border-pink-200/60 bg-white/80 p-8 shadow-2xl shadow-pink-100/50 backdrop-blur-md dark:border-pink-800/40 dark:bg-gray-950/80 dark:shadow-pink-900/20 md:px-16 md:py-16">
                  {/* Corner decorations */}
                  <Heart className="absolute -left-3 -top-3 h-6 w-6 fill-pink-400 text-pink-400" />
                  <Heart className="absolute -bottom-3 -left-3 h-6 w-6 fill-pink-400 text-pink-400" />
                  <Heart className="absolute -right-3 -top-3 h-6 w-6 fill-pink-400 text-pink-400" />
                  <Heart className="absolute -bottom-3 -right-3 h-6 w-6 fill-pink-400 text-pink-400" />

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <p className="mb-2 text-sm font-medium uppercase tracking-widest text-pink-400">
                      A Special Evening Awaits
                    </p>
                    <h1 className="mb-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white md:text-6xl lg:text-7xl">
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
                    <p className="mx-auto mt-6 max-w-lg text-lg text-gray-600 dark:text-gray-300 md:text-xl">
                      You are cordially invited to a dinner with me
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.0 }}
                    className="mx-auto mt-8 max-w-md space-y-4"
                  >
                    <div className="flex items-center justify-center gap-3 rounded-xl bg-pink-50/80 p-4 dark:bg-pink-950/30">
                      <UtensilsCrossed className="h-6 w-6 text-pink-500" />
                      <div className="text-left">
                        <p className="text-xs font-medium uppercase tracking-wider text-pink-400">
                          Restaurant
                        </p>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                          K Flavors Buffet
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 rounded-xl bg-pink-50/80 p-4 dark:bg-pink-950/30">
                      <MapPin className="h-6 w-6 text-pink-500" />
                      <div className="text-left">
                        <p className="text-xs font-medium uppercase tracking-wider text-pink-400">
                          Location
                        </p>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
                          Legarda, Baguio City
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 rounded-xl bg-pink-50/80 p-4 dark:bg-pink-950/30">
                      <Calendar className="h-6 w-6 text-pink-500" />
                      <div className="text-left">
                        <p className="text-xs font-medium uppercase tracking-wider text-pink-400">
                          When
                        </p>
                        <p className="text-lg font-semibold text-gray-800 dark:text-white">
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
                    className="mt-6 flex items-center justify-center gap-1"
                  >
                    <span className="relative flex h-3 w-3 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-500 opacity-75"></span>
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500"></span>
                    </span>
                    <p className="text-xs text-pink-500 font-medium">Awaiting your response</p>
                  </motion.div>
                </div>
              </div>

              {/* Question */}
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="mt-10 text-2xl font-semibold text-gray-800 dark:text-white md:text-3xl"
              >
                Would you like to have dinner with me? 💕
              </motion.h2>

              {/* Buttons */}
              <motion.div
                ref={containerRef}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
                className="relative mt-8 flex items-center justify-center gap-6"
                style={{ minHeight: "120px" }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleYes}
                    disabled={sending}
                    className="bg-gradient-to-r from-pink-500 to-rose-500 px-10 py-6 text-lg font-semibold text-white shadow-lg shadow-pink-500/30 hover:from-pink-600 hover:to-rose-600 hover:shadow-xl hover:shadow-pink-500/40"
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
                        <Heart className="mr-2 h-5 w-5 fill-current" />
                        Yes, I&apos;d love to!
                      </>
                    )}
                  </Button>
                </motion.div>

                <motion.div
                  animate={{ x: noPos.x, y: noPos.y }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onHoverStart={dodgeNo}
                  onTouchStart={dodgeNo}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-gray-300 px-10 py-6 text-lg text-gray-400 dark:border-gray-700 dark:text-gray-500"
                    onMouseEnter={dodgeNo}
                    onClick={dodgeNo}
                  >
                    {noMessages[Math.min(noCount, noMessages.length - 1)]}
                  </Button>
                </motion.div>
              </motion.div>

              {noCount >= 3 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 text-sm text-pink-400"
                >
                  Hint: The &quot;No&quot; button doesn&apos;t want to be clicked 😏
                </motion.p>
              )}
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <PartyPopper className="mx-auto h-20 w-20 text-pink-500" />
            </motion.div>

            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-5xl font-bold md:text-7xl"
            >
              <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 bg-clip-text text-transparent">
                Yay! 🎉
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 max-w-md text-xl text-gray-600 dark:text-gray-300"
            >
              Can&apos;t wait to see you at K Flavors Buffet, Jodi! It&apos;s going to be an amazing evening together! 💕
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-8 rounded-2xl border border-pink-200/60 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-pink-800/40 dark:bg-gray-950/80"
            >
              <p className="text-lg font-semibold text-gray-800 dark:text-white">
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
                  x: (Math.random() - 0.5) * 400,
                  y: -Math.random() * 500 - 100,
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
                <Heart className="h-6 w-6 fill-current" />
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
