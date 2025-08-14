import React from "react";


const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 w-full  bottom-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* لوگو و توضیحات کوتاه */}
          <div className="mb-4 md:mb-0">
            <h2 className="text-2xl font-bold">لوگو</h2>
            <p className="mt-2 text-gray-400">توضیحات کوتاه درباره شرکت یا سایت.</p>
          </div>

          {/* شبکه‌های اجتماعی */}
          <div className="flex flex-col md:flex-row items-center">
            <h2 className="mb-4 md:mb-0 md:mr-4">ما را در شبکه‌های اجتماعی دنبال کنید</h2>
            <div className="flex space-x-4 mb-4 md:mb-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M...Z" /></svg> {/* آیکن فیسبوک */}
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M...Z" /></svg> {/* آیکن توییتر */}
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M...Z" /></svg> {/* آیکن اینستاگرام */}
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M...Z" /></svg> {/* آیکن تلگرام */}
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
