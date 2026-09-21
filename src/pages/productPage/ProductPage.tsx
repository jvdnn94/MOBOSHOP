import { useParams } from "react-router-dom";
import Button from "../../components/button/Button";
import ShopContainer from "../../components/container/Container";
import {  useEffect, useState } from "react";
import { GetSingleProduct } from "../../services/api";
import { IProducts } from "../../types/services";
import { useShopCartContext } from "../../context/shopContext";

function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<IProducts | null>(null);
  const [loading, setLoading] = useState(true);

  const { HandleIncreaseProduct, RemoveFromCart, GetProductqty, RemoveProduct } =
    useShopCartContext();

  const productId = Number(id);

  useEffect(() => {
    setLoading(true);
    GetSingleProduct(productId)
      .then((res) => setProduct(res))
      .finally(() => setLoading(false));
  }, [productId]);

  const quantity = GetProductqty(productId);

  if (loading) {
    return (
      <ShopContainer>
        <div className=" min-h-screen  dark:bg-gray-950 py-10 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-6">
                <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse w-3/4" />
                <div className="h-32 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
                <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse w-1/2" />
              </div>
              <div className="lg:col-span-4">
                <div className="bg-gray-200 dark:bg-gray-800 rounded-3xl h-96 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </ShopContainer>
    );
  }

  if (!product) {
    return (
      <ShopContainer>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-2xl text-red-600">محصول یافت نشد!</p>
        </div>
      </ShopContainer>
    );
  }

  return (
    <ShopContainer>
      <div dir="rtl" className=" min-h-screen md:mt-12 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12 px-4">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            <div className="lg:col-span-5">
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-96 object-contain mx-auto hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* اطلاعات محصول */}
            <div className="lg:col-span-7 space-y-8">

              {/* عنوان */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white leading-tight">
                  {product.title}
                </h1>
                <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* قیمت و دکمه‌ها */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 text-right mb-8">
                  <span className="text-2xl font-bold text-gray-700 dark:text-gray-300">قیمت:</span>
                  <span className="text-4xl font-black text-emerald-600 dark:text-emerald-400">
                    {product.price.toLocaleString()}
                  </span>
                  <span className="text-xl text-gray-600 dark:text-gray-400">تومان</span>
                </div>

                {/* دکمه‌های سبد خرید */}
                {quantity === 0 ? (
                  <Button
                    onClick={() => HandleIncreaseProduct(productId)}
                    variant="shopcol"
                    size="lg"
                    className="w-full py-5 text-xl font-bold rounded-2xl shadow-2xl hover:shadow-amber-400/50 transform hover:scale-105 transition-all duration-300"
                  >
                    افزودن به سبد خرید
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-6 bg-gray-100 dark:bg-gray-700 rounded-2xl p-4">
                      <Button
                        onClick={() => HandleIncreaseProduct(productId)}
                        variant="primary"
                        size="lg"
                        className="px-8 text-2xl"
                      >
                        +
                      </Button>

                      <span className="text-3xl font-bold text-gray-800 dark:text-white min-w-20 text-center">
                        {quantity}
                      </span>

                      <Button
                        onClick={() => RemoveFromCart(productId)}
                        variant="primary"
                        size="lg"
                        className="px-8 text-2xl"
                        disabled={quantity <= 1}
                      >
                        {quantity <= 1 ? "حذف" : "−"}
                      </Button>
                    </div>

                    <Button
                      onClick={() => RemoveProduct(productId)}
                      variant="danger"
                      className="w-full py-4 text-lg font-medium rounded-xl"
                    >
                      حذف از سبد خرید
                    </Button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 text-center">
                  <p className="text-green-700 dark:text-green-400 font-bold">گارانتی اصالت</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 text-center">
                  <p className="text-blue-700 dark:text-blue-400 font-bold">ارسال رایگان</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </ShopContainer>
  );
}

export default ProductPage;