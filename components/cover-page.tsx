"use client";

import { motion } from "framer-motion";

interface CoverPageProps {
  onStart: () => void;
}

export function CoverPage({ onStart }: CoverPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 max-w-2xl"
      >
        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-24 h-px bg-primary/50 mx-auto mb-8"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-4"
        >
          Dark Triad Test
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-4xl md:text-6xl font-light tracking-tight mb-6 text-balance"
        >
          暗黑人格测试
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-12 text-pretty"
        >
          探索你内心深处的三重暗影
          <br />
          马基雅维利主义 · 自恋 · 精神病态倾向
        </motion.p>

        {/* Three traits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-12"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧠</span>
            <div className="text-left">
              <p className="text-sm text-foreground">马基雅维利</p>
              <p className="text-xs text-muted-foreground">权力与操控</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">👑</span>
            <div className="text-left">
              <p className="text-sm text-foreground">自恋</p>
              <p className="text-xs text-muted-foreground">优越感与自我</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧊</span>
            <div className="text-left">
              <p className="text-sm text-foreground">冷漠</p>
              <p className="text-xs text-muted-foreground">冷漠与结果</p>
            </div>
          </div>
        </motion.div>

        {/* Start button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          onClick={onStart}
          className="group relative px-12 py-4 bg-primary text-primary-foreground font-medium tracking-wide transition-all duration-300 hover:bg-primary/90"
        >
          <span className="relative z-10">开始测试</span>
          <motion.div
            className="absolute inset-0 bg-accent/20"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
            style={{ transformOrigin: "left" }}
          />
        </motion.button>

        {/* Test info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="text-muted-foreground text-xs mt-8 tracking-wide"
        >
          共 20 道情景题 · 约 5 分钟完成
        </motion.p>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="w-24 h-px bg-primary/50 mx-auto mt-12"
        />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase">
          Scroll to reveal
        </p>
      </motion.div>
    </div>
  );
}
