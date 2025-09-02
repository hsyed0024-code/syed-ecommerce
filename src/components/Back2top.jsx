/* src/components/Back2top.jsx */
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function Back2top() {
  const [visible, setVisible] = useState(false);

  // Show button on scroll
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {visible && (
        <button
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6 
            bg-pink-600 text-white 
            w-12 h-12 flex items-center justify-center 
            rounded-full shadow-lg 
            hover:bg-pink-700 transition-colors
            animate-bounce
            z-50
          "
        >
          <ArrowUp size={22} />
        </button>
      )}
    </div>
  );
}
