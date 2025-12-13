"use client";

import { FEATURED_TOOLS } from "@/lib/constants";
import { Shield, FileText, Hash } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 }
};

export default function FeaturedSection() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-background rounded-3xl shadow-xl p-8 md:p-12 mb-20 border border-border/50"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-16">
        {t('home.featured_section_title')}
      </h2>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {FEATURED_TOOLS.map((feature, index) => (
          <motion.div
            key={index}
            variants={item}
            className="text-center p-6 rounded-2xl hover:bg-muted/50 transition-colors duration-300"
          >
            <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm transform hover:scale-110 transition-transform duration-300">
              <feature.icon
                className={`h-10 w-10 ${feature.icon === Shield
                    ? "text-green-600"
                    : feature.icon === FileText
                      ? "text-blue-600"
                      : feature.icon === Hash
                        ? "text-purple-600"
                        : "text-pink-600"
                  }`}
              />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              {t(feature.titleKey || feature.title)}
            </h3>
            <p className="text-muted-foreground leading-relaxed">{t(feature.descriptionKey || feature.description)}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
