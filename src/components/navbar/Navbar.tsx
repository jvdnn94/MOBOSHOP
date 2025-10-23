import { Link } from "react-router-dom";
import { useShopCartContext } from "../../context/shopContext";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import MOBOLOGO from "../../assets/images/MOBOLOGO.png";
import ShopContainer from "../container/Container";

export function Navbar() {
  const { CartQty } = useShopCartContext();
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isRegister, setIsRegister] = useState(false); // حالت ثبت‌نام/ورود

  const closeModal = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.id === "authModalBg") {
      setShowAuthModal(false);
      setIsRegister(false);
    }
  };

  return (
    <>
      <nav
        className="h-16 border-b text-slate-100 top-0 fixed w-full z-50 flex items-center justify-between bg-stone-900 px-4"
        dir="rtl"
      >
        <ShopContainer>
          <div className="flex justify-between items-center">
            {/* دکمه منو موبایل */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white text-2xl"
              >
                {isOpen ? <HiX /> : <HiMenu />}
              </button>
            </div>

            {/* منو دسکتاپ */}
            <ul
              className="hidden md:flex flex-row-reverse text-gray-400 transition-colors duration-200 align-middle"
              dir="ltr"
            >
              <li className="mx-4 h-full">
                <img src={MOBOLOGO} alt="لوگوی سایت" className="w-24 h-16" />
              </li>
              <li className="mx-4 mt-3 hover:text-white">
                <Link to="/">خانه</Link>
              </li>
              <li className="mx-4 mt-3 hover:text-white">
                <Link to="/store">فروشگاه</Link>
              </li>
              <li className="mx-4 mt-3 hover:text-white">
                <Link to="/technews">اخبار فناوری</Link>
              </li>
            </ul>

            {/* لوگو وسط در موبایل */}
            <div>
              <img src={MOBOLOGO} alt="لوگوی سایت" className="w-24 h-16 md:hidden" />
            </div>

            {/* سمت چپ */}
            <div className="flex items-center gap-4">
              {/* سبد خرید */}
              <div className="mx-4 mt-3 hover:text-white relative hidden md:flex">
                <Link to="/shopcart">
                  <i className="fa-solid fa-cart-shopping relative"></i>
                  {CartQty !== 0 && (
                    <span className="absolute -top-2 -right-4 h-6 w-6 flex items-center justify-center rounded-full bg-orange-500 text-xs">
                      {CartQty}
                    </span>
                  )}
                </Link>
              </div>

              {/* ورود/ثبت‌نام دسکتاپ */}
              <div className="hidden md:flex">
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-4 py-1 bg-orange-500 rounded hover:bg-orange-600 transition"
                >
                  ورود / ثبت‌نام
                </button>
              </div>
            </div>

            {/* منو موبایل */}
            {isOpen && (
              <div className="absolute top-16 right-0 w-[40vw] bg-stone-900 md:hidden">
                <ul className="flex flex-col pr-8 py-4">
                  <li
                    className="py-2 text-gray-400 hover:text-white"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link to="/">خانه</Link>
                  </li>
                  <li
                    className="py-2 text-gray-400 hover:text-white"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link to="/store">فروشگاه</Link>
                  </li>
                  <li
                    className="py-2 text-gray-400 hover:text-white"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link to="/technews">اخبار فناوری</Link>
                  </li>

                  {/* سبد خرید موبایل */}
                  <li
                    className="py-2 text-gray-400 hover:text-white relative"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link to="/shopcart">
                      <i className="fa-solid fa-cart-shopping relative"></i>
                      {CartQty !== 0 && (
                        <span className="absolute top-0 -right-4 h-5 w-5 flex items-center justify-center rounded-full bg-orange-500 text-xs">
                          {CartQty}
                        </span>
                      )}
                    </Link>
                  </li>

                  {/* ورود/ثبت‌نام موبایل */}
                  <li className="py-2">
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        setShowAuthModal(true);
                      }}
                      className="px-4 py-1 bg-orange-500 rounded hover:bg-orange-600 transition"
                    >
                      ورود / ثبت‌نام
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </ShopContainer>
      </nav>


      {/* مودال ورود/ثبت‌نام */}
      {showAuthModal && (
        <div
          id="authModalBg"
          onClick={closeModal}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]"
        >
          <div className="bg-stone-900 text-white p-6 rounded-lg w-80 relative">
            {/* دکمه بستن */}
            <button
              onClick={() => {
                setShowAuthModal(false);
                setIsRegister(false);
              }}
              className="absolute top-2 right-2 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            {/* عنوان */}
            <h2 className="text-xl font-bold mb-4 text-center">
              {isRegister ? "ثبت‌نام" : "ورود"}
            </h2>

            {/* فرم */}
            <form className="flex flex-col gap-3">
              {isRegister && (
                <>
                  <input
                    type="text"
                    placeholder="نام"
                    className="p-2 rounded bg-stone-800 border border-gray-600 focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="نام خانوادگی"
                    className="p-2 rounded bg-stone-800 border border-gray-600 focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="tel"
                    placeholder="شماره تلفن"
                    className="p-2 rounded bg-stone-800 border border-gray-600 focus:outline-none focus:border-orange-500"
                  />
                </>
              )}
              <input
                type="email"
                placeholder="ایمیل"
                className="p-2 rounded bg-stone-800 border border-gray-600 focus:outline-none focus:border-orange-500"
              />
              <input
                type="password"
                placeholder="رمز عبور"
                className="p-2 rounded bg-stone-800 border border-gray-600 focus:outline-none focus:border-orange-500"
              />

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 p-2 rounded mt-2"
              >
                {isRegister ? "ثبت‌نام" : "ورود"}
              </button>

              <p className="text-sm text-center text-gray-400 mt-2">
                {isRegister ? (
                  <>
                    قبلاً ثبت‌نام کرده‌اید؟{" "}
                    <span
                      className="text-orange-400 cursor-pointer hover:underline"
                      onClick={() => setIsRegister(false)}
                    >
                      وارد شوید
                    </span>
                  </>
                ) : (
                  <>
                    حساب کاربری ندارید؟{" "}
                    <span
                      className="text-orange-400 cursor-pointer hover:underline"
                      onClick={() => setIsRegister(true)}
                    >
                      ثبت‌نام کنید
                    </span>
                  </>
                )}
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
