import { useEffect, useState } from "react";
import { IProducts } from "../../types/services";
import { GetProductsData } from "../../services/api";
import { ProductItem } from "../../components/productItem/ProductItem";
import ShopContainer from "../../components/container/Container";
import { Link } from "react-router-dom";
import Button from "../../components/button/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import MOBO from "../../assets/images/MOBO.png";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function Home() {
  const [products, setProducts] = useState<IProducts[]>([]);

  useEffect(() => {
    GetProductsData().then(setProducts);
  }, []);

  const featuredProducts = products.sort(() => 0.5 - Math.random()).slice(0, 10);

  return (
    <ShopContainer>
      <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 min-h-screen">

        <div className="relative h-96 md:h-[520px] lg:h-[600px] overflow-hidden bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500">
          <img
            src={MOBO}
            alt="موبو شاپ"
            className="absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-white/30 dark:bg-black/20" />

          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 dark:text-white drop-shadow-xl">
              موبو<span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">شاپ</span>
            </h1>
            <p className="mt-6 text-xl md:text-3xl font-medium text-gray-800 dark:text-gray-200 max-w-4xl">
              مرجع مطمئن خرید موبایل، لپ‌تاپ، تبلت و لوازم جانبی با ضمانت اصالت کالا
            </p>
            <Link to="/store" className="mt-10">
              <Button
                variant="shopcol"
                size="lg"
                className="px-14 py-6 text-2xl font-bold rounded-2xl shadow-2xl hover:shadow-amber-400/50 transform hover:scale-105 transition-all duration-300"
              >
                همین حالا خرید کن
              </Button>
            </Link>
          </div>
        </div>

        <section className="container my-2 relative z-20">
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl px-2 border border-gray-100 dark:border-gray-800">
            <h2 className="text-3xl md:text-4xl font-bold text-right mb-10 text-gray-800 dark:text-white">
              <span className="bg-gradient-to-l from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                محصولات ویژه امروز
              </span>
            </h2>

            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 3 },
              }}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000 }}
              loop={true}

            >
              {featuredProducts.map((product) => (
                <SwiperSlide key={product.id} className="!h-auto overflow-visible py-4">
                  <Link to={`/productpage/${product.id}`} className="block h-full">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-2xl border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:border-emerald-400 hover:-translate-y-4 flex flex-col h-full min-h-96">
                      <div className="px-4 pt-4">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-48 md:h-64 w-full object-contain group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      <div className="mt-auto px-4 pb-6 text-center">
                        <h3 className="font-semibold text-gray-800 dark:text-gray-200 line-clamp-2">
                          {product.title}
                        </h3>
                        <p className="mt-5 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                          {product.price.toLocaleString()} تومان
                        </p>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        {/* جدیدترین محصولات */}
        <section className="container my-10 px-8 py-20 bg-gray-50 dark:bg-gray-950">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              جدیدترین محصولات
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg font-medium">
              اولین نفری باشید که جدیدترین‌ها رو می‌بینه!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products
              .filter((p) => parseInt(p.id) <= 3)
              .map((product) => (
                <Link key={product.id} to={`/productpage/${product.id}`} className="group block">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700 transition-all duration-500 hover:border-emerald-400 hover:-translate-y-3 overflow-hidden">
                    <ProductItem {...product} />
                  </div>
                </Link>
              ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/store">
              <Button
                variant="shopcol"
                size="lg"
                className="px-16 py-6 text-2xl font-bold rounded-2xl shadow-2xl hover:shadow-amber-400/60"
              >
                مشاهده همه محصولات
              </Button>
            </Link>
          </div>
        </section>

        {/* فاصله نرم و زیبا قبل از فوتر */}
        <div className="h-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900"></div>
      </div>
    </ShopContainer>
  );
}