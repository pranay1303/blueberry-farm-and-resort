import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "All" },
    { id: "rooms", label: "Rooms" },
    { id: "pool", label: "Pool" },
    { id: "dining", label: "Dining" },
    { id: "food", label: "Food" },
    { id: "garden", label: "Garden" },
    { id: "events", label: "Events" },
  ];

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1760067537116-de1f76fe8f95?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBhY2NvbW1vZGF0aW9uJTIwYmVkcm9vbXxlbnwxfHx8fDE3NjcwMDg1ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "rooms",
      title: "Deluxe AC Room",
    },
    {
      url: "https://images.unsplash.com/photo-1722409195473-d322e99621e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBwb29sfGVufDF8fHx8MTc2NzAwNzExMHww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "pool",
      title: "Swimming Pool",
    },
    {
      url: "https://images.unsplash.com/photo-1752563029948-de870b0add3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBkaW5pbmclMjBoYWxsfGVufDF8fHx8MTc2NzAwODU4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "dining",
      title: "AC Dining Hall",
    },
    {
      url: "https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzY2OTg5ODAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "food",
      title: "Delicious Cuisine",
    },
    {
      url: "https://images.unsplash.com/photo-1728436491560-b4bedb63b844?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBnYXJkZW4lMjBsYXdufGVufDF8fHx8MTc2NzAwODU4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "garden",
      title: "Lawn & Garden",
    },
    {
      url: "https://images.unsplash.com/photo-1595732301236-42a26208b2fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwcGFydHklMjBldmVudHxlbnwxfHx8fDE3NjcwMDg1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "events",
      title: "Events & Celebrations",
    },
    {
      url: "https://images.unsplash.com/photo-1689809056564-edca1d3f3817?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlYmVycnklMjBmYXJtJTIwbmF0dXJlfGVufDF8fHx8MTc2NzAwODU4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "garden",
      title: "Nature Views",
    },
    {
      url: "https://images.unsplash.com/photo-1628676306092-1238ef1dc851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjB2YWNhdGlvbiUyMGhhcHB5fGVufDF8fHx8MTc2NzAwODU4NHww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "events",
      title: "Family Fun",
    },
  ];

  const filteredImages =
    activeTab === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeTab);

  return (
    <section id="gallery" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-9xl">📸</div>
        <div className="absolute bottom-20 right-20 text-9xl">🎨</div>
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Gallery</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Visual Tour of Our Resort
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our beautiful spaces through images
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-full transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105"
                  : "bg-card border border-border text-foreground hover:border-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.url + index}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.05 * index }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold">{image.title}</h3>
                  <p className="text-white/70 text-sm capitalize">
                    {image.category}
                  </p>
                </div>
              </div>

              {/* Corner Badge */}
              <div className="absolute top-2 right-2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white">🔍</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-muted-foreground mt-12"
        >
          More photos will be updated soon. Visit us to experience the beauty in
          person! 📷
        </motion.p>
      </div>
    </section>
  );
}
