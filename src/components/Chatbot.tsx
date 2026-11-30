"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { X, Maximize2 } from "lucide-react";
import Image from "next/image";
import { SupportChat } from "@/components/SupportChat";

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    if (isOpen || !showTooltip) return;
    const timer = setTimeout(() => setShowTooltip(false), 3000);
    return () => clearTimeout(timer);
  }, [isOpen, showTooltip]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      <AnimatePresence mode="wait">
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
              transition: {
                type: "spring",
                stiffness: 80,
                damping: 12,
              },
            }}
            exit={{
              opacity: 0,
              x: 10,
              scale: 0.95,
              transition: { duration: 0.2, ease: "easeOut" },
            }}
            className="bg-white text-black px-4 py-2 rounded-full shadow-md border border-orange-200 
                     flex items-center gap-2 cursor-pointer hover:bg-gray-50/80 transition-all"
            onClick={() => setShowTooltip(false)}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">
                Your IT Helpdesk, just a click away
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
            <Button
              variant="ghost"
              aria-label="Open IT support chat"
              size="icon"
              className="rounded-full w-20 h-20 p-0 overflow-hidden cursor-pointer transition-shadow duration-200 hover:shadow-lg"
            >
              <Image
                src="/bot.png"
                alt=""
                width={72}
                height={72}
                className="w-20 h-20 object-contain transition-transform duration-200"
                priority
              />
            </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[90vw] md:w-[450px] p-0 mb-4 border-2 rounded-xl overflow-hidden shadow-lg"
          side="top"
          align="end"
          sideOffset={12}
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: "spring", stiffness: 100, damping: 15 },
            }}
            className="flex flex-col h-[min(500px,calc(100dvh-8rem))]"
          >
            <div className="p-4 border-b bg-orange-600 flex justify-between items-center">
              <h3 className="font-semibold text-white flex items-center gap-2">
                IT Support Assistant
              </h3>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full text-white hover:bg-orange-500/20"
                  asChild
                >
                  <Link href="/chat" aria-label="Open full chat">
                    <Maximize2 className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full text-white hover:bg-orange-500/20"
                  aria-label="Close chat"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <SupportChat />
          </motion.div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
