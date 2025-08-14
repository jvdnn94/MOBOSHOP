import React, { useEffect, useState } from "react";
import { IProducts } from "../../types/services";
import { GetProductsData } from "../../services/api";
import { ProductItem } from "../../components/productItem/ProductItem";
import ShopContainer from "../../components/container/Container";
import { Link } from "react-router-dom";
import Button from "../../components/button/Button";
import { CarouselItem } from "../crousel/crosselItem";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function Home() {
  const [TProducts, setTProducts] = useState<IProducts[]>([]);

  useEffect(() => {
    GetProductsData().then((result) => {
      setTProducts(result);
    });
  }, []);

  const getRandomProducts = (products: IProducts[], count: number): IProducts[] => {
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const randomProducts = getRandomProducts(TProducts, 5);

  return (
  <ShopContainer>
      <div className="bg-slate-500 pt-24">
      <div className="text-center py-5 text-2xl sm:text-3xl font-bold">
        <h1 className="font-serif">به موبو شاپ خوش آمدید</h1>
      </div>

      <ShopContainer>
        {/* اسلایدر محصولات تصادفی با Swiper */}
        <div className="relative my-5 bg-slate-50 rounded-md mx-3 py-2">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {randomProducts.map((item) => (
              <SwiperSlide key={item.id}>
                <Link to={`/productpage/${item.id}`}>
                  <div className="p-2 bg-red-100 rounded shadow hover:shadow-lg transition-shadow duration-300 mx-1 ">
                    <CarouselItem {...item} />
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* محصولات جدید */}
        <div className="pb-4">
          <h2 className="text-right my-5 text-xl sm:text-2xl font-semibold">
            جدیدترین محصولات
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-2">
            {TProducts.map((item) => {
              const IdNumber = parseInt(item.id);
              if (IdNumber <= 6) {
                return (
                  <Link key={item.id} to={`/productpage/${item.id}`}>
                    <ProductItem {...item} />
                  </Link>
                );
              }
              return null;
            })}
          </div>

          <div className="text-center my-5">
            <Link to="/store">
              <Button variant="success" className="px-4 py-2 sm:px-5 sm:py-3">
                محصولات بیشتر
              </Button>
            </Link>
          </div>
        </div>
      </ShopContainer>
    </div>
  </ShopContainer>
  );
}
