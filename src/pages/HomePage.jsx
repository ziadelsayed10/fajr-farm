import farmBg from "../assets/grass.webp";
import farmerIcon from "../assets/planting.png";
import factoryIcon from "../assets/factory.png";

export default function HomePage({ onNavigate }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${farmBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 flex flex-col items-center p-4 w-full">
        {/* Title */}
        <h6 className="text-red-800 text-xl md:text-4xl font-semibold mb-6 text-center tracking-wide drop-shadow-lg">
          نسخة تجريبية
        </h6>
        <h1 className="text-white text-2xl md:text-4xl font-bold mb-6 text-center tracking-wide drop-shadow-lg">
          فجر انترناشيونال
        </h1>
        <p className="text-white text-lg md:text-2xl mb-12 text-center font-medium opacity-90">
          منصة متكاملة لربط المزارع بمصانع الأعلاف
        </p>

        {/* Cards */}
        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl justify-center">
          {/* Farm Client Card */}
          <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 flex flex-col items-center gap-4 min-w-[220px]">
            <img src={farmerIcon} alt="farmer" className="w-16 h-16" />
            <p className="text-white text-base text-center font-light">تسجيل عميل مزرعة</p>
            <button
              onClick={() => onNavigate("farm")}
              className="mt-2 flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-all text-white px-6 py-2 rounded-lg font-medium"
            >
              تسجيل
              <span className="text-xl leading-none">›</span>
            </button>
          </div>

          {/* Factory Card */}
          <div className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 flex flex-col items-center gap-4 min-w-[220px]">
            <img src={factoryIcon} alt="factory" className="w-16 h-16" />
            {/* <img src={factoryIcon} alt="factory" className="w-16 h-16 invert" /> */}
            <p className="text-white text-base text-center font-light">تسجيل مصنع أعلاف وإضافات علفية</p>
            <button
              onClick={() => onNavigate("factory")}
              className="mt-2 flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-all text-white px-6 py-2 rounded-lg font-medium"
            >
              تسجيل
              <span className="text-xl leading-none">›</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      {/* <div className="absolute bottom-4 w-full text-center text-white/60 text-sm z-10">
        WWW.FajrInternational.Com
      </div> */}
    </div>
  );
}
