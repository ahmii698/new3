import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";

export default function TransformationSection() {
  const transformations = [
    {
      id: 1,
      name: "Alex Turner",
      result: "12 Weeks Transformation",
      image: img1,
      stats: "-15% Body Fat | +8kg Muscle",
      description: "With proper nutrition + right supplements",
      beforeLabel: "BEFORE",
      afterLabel: "AFTER",
      duration: "4 Months Later",
    },
    {
      id: 2,
      name: "Mike Johnson", 
      result: "16 Weeks Transformation",
      image: img2,
      stats: "-20% Body Fat | +10kg Muscle",
      description: "With proper nutrition + right supplements",
      beforeLabel: "BEFORE",
      afterLabel: "AFTER",
      duration: "4 Months Later",
    },
    {
      id: 3,
      name: "David Chen",
      result: "20 Weeks Transformation",
      image: img3,
      stats: "-18% Body Fat | +12kg Muscle",
      description: "With proper nutrition + right supplements",
      beforeLabel: "BEFORE",
      afterLabel: "AFTER",
      duration: "4 Months Later",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % transformations.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [transformations.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? transformations.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % transformations.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentItem = transformations[currentIndex];

  return (
    <div className="px-6 md:px-12 max-w-7xl mx-auto py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
          REAL <span className="text-primary">TRANSFORMATION</span> STORIES
        </h2>
        <div className="mt-3 mx-auto h-1 w-16 bg-primary rounded" />
        <p className="mt-4 text-white/60 text-sm">
          Real results from our community members
        </p>
      </div>

      {/* Carousel Container */}
      <div className="relative max-w-4xl mx-auto">
        {/* VS Badge */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-primary text-white font-bold px-4 py-2 rounded-full shadow-lg text-sm">
          VS
        </div>

        {/* Main Image Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-card to-background">
          {/* Image Container - Simple, No Duplicate */}
          <div className="relative aspect-[4/3] overflow-hidden bg-black/50">
            <img
              src={currentItem.image}
              alt={`${currentItem.name} transformation`}
              className="h-full w-full object-cover"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Labels */}
            <div className="absolute bottom-4 left-4 z-10 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <span className="text-white font-bold text-sm">{currentItem.beforeLabel}</span>
            </div>
            <div className="absolute bottom-4 right-4 z-10 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <span className="text-white font-bold text-sm">{currentItem.afterLabel}</span>
            </div>

            {/* Duration Badge */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-primary/90 backdrop-blur-sm px-4 py-1.5 rounded-full">
              <span className="text-white text-xs font-bold">{currentItem.duration}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 text-center">
            <h3 className="font-bold text-white text-xl mb-1">{currentItem.name}</h3>
            <p className="text-primary text-md font-semibold mb-2">{currentItem.result}</p>
            <p className="text-white/60 text-sm mb-2">{currentItem.stats}</p>
            <p className="text-white/70 text-sm">{currentItem.description}</p>
            
            <button className="mt-4 inline-flex items-center gap-2 rounded-md border border-primary/50 px-6 py-2 text-sm font-semibold text-white hover:bg-primary/20 transition-all">
              View Full Story →
            </button>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={goToPrevious}
          className="absolute left-[-50px] top-1/2 -translate-y-1/2 bg-black/50 hover:bg-primary/80 rounded-full p-2 transition-all duration-300 backdrop-blur-sm z-20"
        >
          <ChevronLeft className="h-5 w-5 text-white" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-[-50px] top-1/2 -translate-y-1/2 bg-black/50 hover:bg-primary/80 rounded-full p-2 transition-all duration-300 backdrop-blur-sm z-20"
        >
          <ChevronRight className="h-5 w-5 text-white" />
        </button>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {transformations.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                currentIndex === index
                  ? "w-8 h-2 bg-primary"
                  : "w-2 h-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}