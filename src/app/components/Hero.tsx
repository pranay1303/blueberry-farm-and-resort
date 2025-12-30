import { motion } from "motion/react";
import { Download, MessageCircle, Sparkles } from "lucide-react";

export function Hero() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/918605957962", "_blank");
  };

  const handleDownload = () => {
    // Placeholder for brochure download
    alert("Brochure download will be available soon!");
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1722409195473-d322e99621e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBwb29sfGVufDF8fHx8MTc2NzAwNzExMHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Blueberry Farm & Resort"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 right-10 text-6xl opacity-20"
      >
        🫐
      </motion.div>
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-1/4 left-10 text-5xl opacity-20"
      >
        🌿
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white"
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm">Premium Nature Resort Experience</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight">
              Escape To Nature
            </h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold bg-gradient-to-r from-purple-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
              Relax, Celebrate & Enjoy
            </h2>
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
          >
            Stylish Stay • Peaceful Nature • Family Fun • Events & Celebrations
          </motion.p>

          {/* Location */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-white/80"
          >
            📍 Mandavane, Tal. Karjat, Maharashtra
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <a
              href="#packages"
              className="group relative px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-full overflow-hidden shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>Book Now</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <button
              onClick={handleWhatsApp}
              className="px-8 py-4 bg-green-500 text-white rounded-full flex items-center gap-2 hover:bg-green-600 transition-all hover:scale-105 shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </button>

            <button
              onClick={handleDownload}
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full border border-white/30 flex items-center gap-2 hover:bg-white/20 transition-all hover:scale-105"
            >
              <Download className="w-5 h-5" />
              Download Brochure
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12"
          >
            {[
              { value: "10+", label: "Acres" },
              { value: "50+", label: "AC Rooms" },
              { value: "500+", label: "Happy Guests" },
              { value: "24/7", label: "Support" },
            ].map((stat, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20"
              >
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-white/70 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
