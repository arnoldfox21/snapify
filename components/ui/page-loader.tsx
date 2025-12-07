"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function PageLoader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative flex flex-col items-center"
      >
        <motion.div
           animate={{
            scale: [1, 1.1, 1],
            opacity: [1, 0.8, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative z-10"
        >
           {/* Using the logo if available, or a fallback icon */}
            <Image 
              src="/images/snapify-logo.png" 
              alt="Snapify" 
              width={150} 
              height={60} 
              className="h-16 w-auto"
              priority
            />
        </motion.div>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="mt-6 h-1 w-32 rounded-full bg-linear-to-r from-blue-600 to-purple-600 opacity-20"
        >
          <motion.div 
             className="h-full rounded-full bg-linear-to-r from-blue-600 to-purple-600"
             animate={{
                x: ["-100%", "100%"]
             }}
             transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "linear"
             }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-sm font-medium text-muted-foreground animate-pulse"
        >
          Loading resources...
        </motion.p>
      </motion.div>
    </div>
  );
}
