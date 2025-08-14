import { Link } from "react-router-dom";
import { useShopCartContext } from "../../context/shopContext";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi"; // آیکون منو و بستن

export function Navbar() {
  const { CartQty } = useShopCartContext();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="h-16 border-b py-2 text-slate-100 top-0 fixed w-full z-50 flex items-center justify-between bg-stone-900 px-4"
    dir="rtl">
      {/* دکمه منو موبایل */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-white text-2xl">
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* لوگو یا عنوان */}
      <div className="text-lg font-bold">لوگو</div>

      {/* منو دسکتاپ */}
      <ul className="hidden md:flex flex-row-reverse" dir="ltr">
        <li className="mx-4 text-gray-400 hover:text-white transition-colors duration-200">
          <Link to="/">خانه</Link>
        </li>
        <li className="mx-4 text-gray-400 hover:text-white transition-colors duration-200">
          <Link to="/store">فروشگاه</Link>
        </li>
        <li className="mx-4 text-gray-400 hover:text-white transition-colors duration-200">
          <Link to="/technews">اخبار فناوری</Link>
        </li>
      </ul>

      {/* سبد خرید */}
      <div>
        <Link className="ml-2 relative" to="/shopcart">
          <button className="mx-4 items-center justify-center mb-1">سبد خرید</button>
          {CartQty !== 0 && (
            <span className="absolute h-6 w-6 flex items-center justify-center rounded-full bg-orange-500 -top-2 -right-0 text-xs">
              {CartQty}
            </span>
          )}
        </Link>
      </div>

      {/* منو موبایل کشویی */}
      {isOpen && (
        <div className="absolute top-16 right-0 w-full bg-stone-900 md:hidden">
          <ul className="flex flex-col items-center py-4">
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
          </ul>
        </div>
      )}
    </nav>
  );
}
