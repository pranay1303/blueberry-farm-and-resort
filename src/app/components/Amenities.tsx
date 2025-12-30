import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import {
  Bed,
  Waves,
  UtensilsCrossed,
  Music,
  Gamepad2,
  Car,
  Wifi,
  Phone,
  Sparkles,
} from "lucide-react";

export function Amenities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const amenities = [
    {
      icon: Bed,
      title: "AC Rooms",
      description: "Spacious & comfortable air-conditioned rooms",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Waves,
      title: "Large Swimming Pool",
      description: "Olympic-sized pool with safety features",
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: UtensilsCrossed,
      title: "AC Dining Hall",
      description: "Multi-cuisine restaurant with Veg/Non-veg",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Sparkles,
      title: "Lawn Party Area",
      description: "Beautiful outdoor space for events",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Music,
      title: "Music & DJ",
      description: "Professional sound system & DJ setup",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Gamepad2,
      title: "Indoor & Outdoor Games",
      description: "Multiple recreation options for all ages",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Car,
      title: "Parking Facility",
      description: "Ample secure parking space",
      color: "from-gray-600 to-gray-700",
    },
    {
      icon: Phone,
      title: "24/7 Support",
      description: "Round-the-clock assistance available",
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Complimentary internet access",
      color: "from-blue-500 to-indigo-500",
    },
  ];

  return (
    <section id="amenities" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full blur-3xl"
        />
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="w-4 h-4" />
            <span>World-Class Amenities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need for a Perfect Stay
          </h2>
          <p className="text-muted-foreground text-lg">
            Premium facilities designed to make your experience comfortable and
            memorable
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-2xl"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

              <div className="relative z-10">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${amenity.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}
                >
                  <amenity.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {amenity.title}
                </h3>
                <p className="text-muted-foreground">{amenity.description}</p>

                {/* Hover Arrow */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="mt-3 text-primary flex items-center gap-1"
                >
                  <span className="text-sm">Learn more</span>
                  <span>→</span>
                </motion.div>
              </div>

              {/* Corner Decoration */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-primary to-accent text-white shadow-2xl">
            <div className="text-left">
              <h3 className="text-xl font-bold mb-1">
                Experience Luxury & Comfort
              </h3>
              <p className="text-white/90">
                Book your stay today and enjoy all amenities
              </p>
            </div>
            <a
              href="tel:+918605957962"
              className="px-8 py-3 bg-white text-primary rounded-full hover:bg-white/90 transition-all hover:scale-105 shadow-lg whitespace-nowrap"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
