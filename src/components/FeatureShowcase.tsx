
import Feature1 from "@/assets/Feature_1.png";

const FeatureShowcase: React.FC = () => {
  return (
    <section className="w-full bg-white py-12 md:py-20">
      <div className="max-w-screen-2xl mx-auto px-[12%]">
        <h2 className="text-center text-[22px] md:text-[26px] font-semibold text-[#202020] mb-8 md:mb-12 leading-snug">
          Comprehensive suite of features designed for modern bus transit operations
        </h2>
        <div
          className="w-full bg-white"
          style={{
            borderRadius: 24,
            padding: 24,
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 32,
            height: "auto",
            minHeight: 0,
            boxShadow: "0px 4px 53.8px 0px rgba(0,0,0,0.10)",
          }}
        >
          {/* Left: Text */}
          <div
            style={{
              maxWidth: 550,
              textAlign: "left",
              flex: 1,
            }}
          >
            <h3
              style={{
                fontSize: 24,
                fontWeight: 500,
                color: "#202020",
                marginBottom: 16,
              }}
            >
              Network creation and visualization
            </h3>
            <p
              style={{
                fontSize: 16,
                fontWeight: 400,
                color: "#202020",
                lineHeight: 1.6,
              }}
            >
              Design bus routes visually on a map; define terminals, add stops, and save routes as reusable digital assets that power scheduling, monitoring, and intelligent transit operations.
            </p>
          </div>
          {/* Right: Image */}
          <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
            <img
              src={Feature1}
              alt="Feature 1"
              style={{
                height: "400px",
                minHeight: "380px",
                maxHeight: "400px",
                borderRadius: 16,
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;
