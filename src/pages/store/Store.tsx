import { ProductItem } from "../../components/productItem/ProductItem";
import ShopContainer from "../../components/container/Container";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetProductsData } from "../../services/api";
import { IProducts } from "../../types/services";

export function Store() {
  const [products, setProducts] = useState<IProducts[]>([]);

  useEffect(() => {
    GetProductsData().then(setProducts);
  }, []);

  return (
    <ShopContainer>
      <div className="mt-12 min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 pt-12">

        <div className="container text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white">
            محصولات
            <span> </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 ml-3">
              موبو‌شاپ
            </span>
          </h1>
          
        </div>

        <div className="container pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-6 lg:gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/productpage/${product.id}`}
                className="group block"
              >
                <div className="
                  bg-white dark:bg-gray-800 
                  rounded-3xl 
                  shadow-lg hover:shadow-2xl 
                  border border-gray-200 dark:border-gray-700 
                  overflow-hidden 
                  transition-all duration-500 
                  hover:border-emerald-400 
                  hover:-translate-y-4 
                  hover:scale-105
                  h-full
                ">
                  <ProductItem {...product} />
                </div>
              </Link>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-32">
              <div className="text-2xl md:text-3xl text-gray-500 dark:text-gray-400 font-medium">
                در حال بارگذاری محصولات...
              </div>
            </div>
          )}
        </div>

        <div className="h-20 bg-gradient-to-t from-gray-50 to-transparent dark:from-gray-950" />
      </div>
    </ShopContainer>
  );
}