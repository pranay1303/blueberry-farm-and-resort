import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Sparkles, Award, Users, Heart } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Sparkles,
      title: "Luxury Stay",
      description: "Modern AC rooms with premium amenities",
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized for excellence in hospitality",
    },
    {
      icon: Users,
      title: "Family Friendly",
      description: "Perfect for all ages and group sizes",
    },
    {
      icon: Heart,
      title: "Memorable Events",
      description: "Celebrations, parties & corporate events",
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
      />

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
              <span className="text-2xl">🫐</span>
              <span>About Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Your Perfect Getaway Awaits
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Nestled in the serene landscapes of Mandavane, Karjat, Blueberry
              Farm & Resort offers a perfect blend of luxury and nature. Spread
              across lush greenery, our resort is your ideal destination for
              family vacations, celebrations, corporate events, and peaceful
              retreats.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether you're looking to unwind by the pool, celebrate a special
              occasion, or host a memorable event, we provide world-class
              amenities combined with warm hospitality to make your stay
              unforgettable.
            </p>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex gap-3 p-4 rounded-xl bg-card border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="col-span-2 h-64 rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1689809056564-edca1d3f3817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlYmVycnklMjBmYXJtJTIwbmF0dXJlfGVufDF8fHx8MTc2NzAwODU4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Resort Nature View"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="h-48 rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1760067537116-de1f76fe8f95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBhY2NvbW1vZGF0aW9uJTIwYmVkcm9vbXxlbnwxfHx8fDE3NjcwMDg1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Luxury Rooms"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="h-48 rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1722409195473-d322e99621e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBwb29sfGVufDF8fHx8MTc2NzAwNzExMHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Resort Pool"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute -top-4 -right-4 bg-gradient-to-br from-primary to-accent text-white rounded-full p-6 shadow-2xl"
            >
              <div className="text-center">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-xs">Happy Guests</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
