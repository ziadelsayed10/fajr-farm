import { useState } from "react";
import farmBg from "../assets/grass.webp";
import SuccessModal from "../components/SuccessModal";

const FORMSUBMIT_EMAIL = "Ofarag199888@gmail.com"; // ← Replace with your email

export default function FarmClientForm({ onBack }) {
  const [form, setForm] = useState({
    clientName: "",
    products: "",
    address: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.clientName.trim()) newErrors.clientName = "هذا الحقل مطلوب";
    if (!form.products.trim()) newErrors.products = "هذا الحقل مطلوب";
    if (!form.address.trim()) newErrors.address = "هذا الحقل مطلوب";
    if (!form.phone.trim()) newErrors.phone = "هذا الحقل مطلوب";
    else if (!/^[0-9+\s\-()]{7,20}$/.test(form.phone.trim()))
      newErrors.phone = "رقم التواصل غير صحيح";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append("اسم عميل المزرعة", form.clientName);
      data.append("المنتجات التي تقوم باستخدامها", form.products);
      data.append("عنوان المزرعة", form.address);
      data.append("رقم التواصل", form.phone);
      data.append("_subject", "تسجيل عميل مزرعة - فجر انترناشيوال");
      data.append("_captcha", "false");

      await fetch(`https://formsubmit.co/${FORMSUBMIT_EMAIL}`, {
        method: "POST",
        body: data,
      });

      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-start relative overflow-hidden"
      style={{
        backgroundImage: `url(${farmBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/30" />

      {/* Form Panel */}
      <div className="relative z-10 bg-white/10 w-full max-w-md min-h-screen flex flex-col shadow-2xl px-8 py-8 sm:py-12 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
        
<button
  onClick={onBack}
  className="text-gray-700 hover:text-gray-900 transition-colors flex-shrink-0 mr-2 bg-gray-200/70 hover:bg-gray-300/70 rounded-lg p-2"
  aria-label="رجوع"
>
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
</button>
            <h2 className="text-xl font-bold text-white">تسجيل عميل مزرعة</h2>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 flex-1">
          {/* Client Name */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">
              إسم عميل المزرعة
            </label>
            <div className="relative">
              <input
                type="text"
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
                placeholder="ادخل إسم عميل المزرعة"
                className={`w-full border rounded-lg py-2.5 px-4 pr-10 text-right text-sm outline-none transition-all ${
                  errors.clientName
                    ? "border-red-400 focus:border-red-500"
                    : "border-gray-200 focus:border-green-500"
                }`}
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </span>
            </div>
            {errors.clientName && <p className="text-red-500 text-xs mt-1">{errors.clientName}</p>}
          </div>

          {/* Products */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">
              المنتجات التي تقوم بإستخدامها
            </label>
            <div className="relative">
              <input
                type="text"
                name="products"
                value={form.products}
                onChange={handleChange}
                placeholder="ادخل المنتجات التي تقوم بإستخدامها"
                className={`w-full border rounded-lg py-2.5 px-4 pr-10 text-right text-sm outline-none transition-all ${
                  errors.products
                    ? "border-red-400 focus:border-red-500"
                    : "border-gray-200 focus:border-green-500"
                }`}
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
              </span>
            </div>
            {errors.products && <p className="text-red-500 text-xs mt-1">{errors.products}</p>}
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">
              عنوان المزرعة
            </label>
            <div className="relative">
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="عنوان المزرعة"
                className={`w-full border rounded-lg py-2.5 px-4 pr-10 text-right text-sm outline-none transition-all ${
                  errors.address
                    ? "border-red-400 focus:border-red-500"
                    : "border-gray-200 focus:border-green-500"
                }`}
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </span>
            </div>
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-white mb-1">
              رقم التواصل
            </label>
            <div className="relative">
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="ادخل رقم التواصل"
                className={`w-full border rounded-lg py-2.5 px-4 pr-10 text-right text-sm outline-none transition-all ${
                  errors.phone
                    ? "border-red-400 focus:border-red-500"
                    : "border-gray-200 focus:border-green-500"
                }`}
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
              </span>
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-7 py-2.5 rounded-lg font-semibold transition-all disabled:opacity-60"
            >
              {loading ? "جاري الإرسال..." : "تسجيل"}
              {!loading && (
                <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 text-center text-gray-400 text-xs">
          WWW.FajrInternational.Com
        </div>
      </div>

      {success && <SuccessModal onClose={() => { setSuccess(false); onBack(); }} />}
    </div>
  );
}
