import { useEffect, useState } from "react";
import { IProducts } from "../../types/services";
import { GetProductsData } from "../../services/api";
import { ProductItem } from "../../components/productItem/ProductItem";
import ShopContainer from "../../components/container/Container";
import { Link } from "react-router-dom";
import Button from "../../components/button/Button";
import { CarouselItem } from "../crousel/crosselItem";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import MOBO from "../../assets/images/MOBO.png";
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

  const randomProducts = getRandomProducts(TProducts, 8);

  return (
    <ShopContainer>
      <div className="bg-lime-300">
        <div className=" w-full flex justify-center ">
          <div className="w-full relative mx-1 pt-0.5">
            <img src={MOBO} alt="relative MOBO Banner" className=" w-full  h-[320px] sm:h-[400px] md:h-[460px] lg:h-[540px] xl:h-[600px]" />
            <div className="absolute bottom-0 left-0 w-full h-1/6 bg-gradient-to-t from-lime-300 to-transparent z-10"></div>

          </div>
          <h1 className="font-serif absolute text-3xl md:text-4xl lg:text-5xl font-extrabold mt-40">به موبو شاپ خوش آمدید</h1>
        </div>

        <ShopContainer>
          {/* اسلایدر محصولات تصادفی با Swiper */}
          <div className="relative bg-slate-50 rounded-md mx-3 h-[470px]">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={1}
              slidesPerView={3}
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
                    <div className="p-1 bg-blue-500 rounded-md shadow hover:shadow-lg transition-shadow duration-300 mx-1 h-[470px]
                    border border-black">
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
                <Button variant="primary" className="px-4 py-2 sm:px-5 sm:py-3 border border-black
                hover:bg-red-600">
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
