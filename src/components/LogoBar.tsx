import React from "react";
import logoA from "@/assets/Logo A.png";
import logoB from "@/assets/Logo B.png";
import logoC from "@/assets/Logo C.png";
import logoD from "@/assets/Logo D.png";

const logos = [
  { src: logoA, alt: "Logo A" },
  { src: logoB, alt: "Logo B" },
  { src: logoC, alt: "Logo C" },
  { src: logoD, alt: "Logo D" },
];

const LogoBar: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 md:py-20 flex flex-col items-center gap-14">
      <div className="flex flex-row flex-wrap justify-center items-center gap-8 md:gap-12 w-full max-w-4xl">
        {logos.map((logo) => (
          <img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 object-contain"
            style={{ maxWidth: 65, maxHeight: 65 }}
          />
        ))}
      </div>
      <h2 className="text-[20px] md:text-[24px] font-semibold text-center text-[#202020] px-6 max-w-3xl leading-snug">
        First "Make in India" Product for Bus service design and operations
      </h2>
    </section>
  );
};

export default LogoBar;
