import MOBOLOGO from "../../assets/images/MOBOLOGO.png";
import { Instagram, Send as Telegram, Twitter, Phone, MapPin, Mail } from "lucide-react";
import ShopContainer from "../container/Container";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800" dir="rtl">
      <ShopContainer>
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

            {/* بخش لوگو و توضیحات */}
            <div className="flex flex-col items-center md:items-start text-center md:text-right">
              <img
                src={MOBOLOGO}
                alt="لوگوی موبو شاپ"
                className="w-32 mb-6 drop-shadow-lg"
              />
              <p className="text-gray-400 leading-8 max-w-xs">
                فروشگاه موبو، مرجع تخصصی فروش موبایل، تبلت، لپ‌تاپ، لوازم جانبی و گجت‌های هوشمند با گارانتی اصالت کالا و ارسال سریع به سراسر ایران
              </p>
              <div className="mt-6">
                <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">
                  دارای نماد اعتماد الکترونیکی
                </span>
              </div>
            </div>

            {/* لینک‌های سریع */}
            <div className="text-center md:text-right">
              <h3 className="text-lg font-bold text-white mb-5">لینک‌های مفید</h3>
              <ul className="space-y-3">
                {["درباره ما", "تماس با ما", "حریم خصوصی", "شرایط و قوانین", "بلاگ", "سوالات متداول"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="inline-block hover:text-green-400 transition-colors duration-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* اطلاعات تماس */}
            <div className="text-center md:text-right">
              <h3 className="text-lg font-bold text-white mb-5">اطلاعات تماس</h3>
              <ul className="space-y-4">
                <li className="flex items-center justify-center md:justify-end gap-3">
                  <Phone className="w-5 h-5 text-green-400 shrink-0" />
                  <span dir="ltr">021-2842 6184</span>
                </li>
                <li className="flex items-center justify-center md:justify-end gap-3">
                  <Mail className="w-5 h-5 text-green-400 shrink-0" />
                  <span dir="ltr">support@moboshop.ir</span>
                </li>
                <li className="flex items-start justify-center md:justify-end gap-3">
                  <MapPin className="w-5 h-5 text-green-400 shrink-0 mt-1" />
                  <span className="leading-7">تهران، خیابان ولیعصر، نرسیده به میدان ونک</span>
                </li>
              </ul>
            </div>

            {/* شبکه‌های اجتماعی + خبرنامه */}
            <div className="text-center md:text-right">
              <h3 className="text-lg font-bold text-white mb-5">ما را دنبال کنید</h3>
              <div className="flex justify-center md:justify-end gap-4 mb-8">
                <a
                  href="#"
                  className="p-3 bg-gray-800 rounded-xl hover:bg-pink-600 hover:scale-110 transition-all duration-300"
                  aria-label="اینستاگرام"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-gray-800 rounded-xl hover:bg-blue-500 hover:scale-110 transition-all duration-300"
                  aria-label="تلگرام"
                >
                  <Telegram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="p-3 bg-gray-800 rounded-xl hover:bg-sky-500 hover:scale-110 transition-all duration-300"
                  aria-label="توییتر"
                >
                  <Twitter className="w-6 h-6" />
                </a>
              </div>

              <p className="text-sm text-gray-500 mb-3">
                با عضویت در خبرنامه از تخفیف‌ها باخبر شوید
              </p>
              <div className="flex flex-col sm:flex-row gap-2 max-w-sm mx-auto md:mx-0">
                <input
                  type="email"
                  placeholder="ایمیل شما"
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 focus:border-green-500 focus:outline-none text-white placeholder-gray-500 text-center sm:text-right"
                />
                <button className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl font-medium transition whitespace-nowrap">
                  عضویت
                </button>
              </div>
            </div>
          </div>

          {/* بخش کپی‌رایت – اصلاح‌شده */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-gray-500">
              <span>© ۱۴۰۴ - تمام حقوق برای</span>
              <span className="text-green-400 font-bold">موبو شاپ</span>
              <span>محفوظ است.</span>
            </div>
            <p className="text-xs text-gray-600 mt-3 text-center">
              طراحی و توسعه با ❤️ توسط تیم توسعه موبو
            </p>
          </div>
        </div>
      </ShopContainer>
    </footer>
  );
};

export default Footer;