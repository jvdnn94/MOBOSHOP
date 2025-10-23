import MOBOLOGO from "../../assets/images/MOBOLOGO.png"
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 w-full  bottom-0 z-50 "
    dir="rtl">
      <div className="container mx-auto ">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* لوگو و توضیحات کوتاه */}
          <div className="mb-4 md:mb-0">
            <img src={MOBOLOGO} alt="لوگوی سایت" className="w-24"/>
            <p className="mt-2 text-gray-400 lg:w-[14vw]" >  این یک فروشگاه ساده فروش موبایل و لوازم جانبی و الکترونیک و پوشاک می باشد</p>
          </div>

          {/* شبکه‌های اجتماعی */}
          <div className="flex flex-row md:flex-col items-center justify-center md:ml-24">
            <h2 className="mb-0 md:mb-4 ">ما را در شبکه‌های اجتماعی دنبال کنید</h2>
           <div className="flex gap-5">
              <a href="#" aria-label="Instagram" className="hover:text-pink-400">
                <i className="fab fa-instagram text-2xl"></i>
              </a>
              <a href="#" aria-label="Telegram" className="hover:text-blue-400">
                <i className="fab fa-telegram-plane text-2xl"></i>
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-sky-400">
                <i className="fab fa-twitter text-2xl"></i>
              </a>
            </div>
          </div>

          {/* لینک‌های مرتبط */}
          <div className="flex flex-col space-y-2 text-gray-400">
            <a href="#" className="hover:text-white transition-colors duration-200">درباره ما</a>
            <a href="#" className="hover:text-white transition-colors duration-200">تماس با ما</a>
            <a href="#" className="hover:text-white transition-colors duration-200">حریم خصوصی</a>
          </div>
        </div>

        {/* آدرس */}
        <div className="text-center mt-4 text-gray-400">
          <p>آدرس: تهران، خیابان انقلاب، پلاک 123</p>
          <p>تلفن: 021-12345678</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
