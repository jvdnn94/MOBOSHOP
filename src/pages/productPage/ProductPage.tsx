import { useParams } from "react-router-dom";
import Button from "../../components/button/Button";
import ShopContainer from "../../components/container/Container";
import { useEffect, useState } from "react";
import { GetSingleProduct } from "../../services/api";
import { IProducts } from "../../types/services";
import { useShopCartContext } from "../../context/shopContext";

function ProductPage() {
  const Params = useParams<{ id: string }>();
  const [SingleP, setSingleP] = useState<IProducts>();

  const { RemoveFromCart, HandleIncreaseProduct, CartItems, GetProductqty, RemoveProduct } =
    useShopCartContext();

  useEffect(() => {
    GetSingleProduct(Params.id as string).then((res) => {
      setSingleP(res);
    });
  }, []);

  return (
    <ShopContainer>
      <div className="bg-slate-100 py-6 px-2 sm:px-4 lg:px-8 min-h-screen">
        <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* بخش اطلاعات محصول */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div className="mb-4 text-right">
                <h1 className="text-lg sm:text-xl md:text-2xl text-gray-500">:عنوان محصول</h1>
                <h2 className="text-2xl sm:text-3xl font-bold">{SingleP?.title}</h2>
              </div>
              <div className="text-right mb-4">
                <p className="text-gray-700">{SingleP?.description}</p>
              </div>
              <div className="flex flex-row-reverse justify-start items-center text-right gap-2">
                <h1 className="text-lg sm:text-xl md:text-2xl text-gray-500">:قیمت</h1>
                <div className="flex items-center gap-1">
                  <h2 className="text-xl sm:text-2xl font-bold">{SingleP?.price}</h2>
                  <span className="text-gray-600">تومان</span>
                </div>
              </div>
            </div>

            {/* بخش تصویر و دکمه‌ها */}
            <div className="lg:col-span-4 bg-slate-200 rounded-lg p-4 flex flex-col items-center">
              <img
                src={SingleP?.image}
                alt={SingleP?.title}
                className="rounded w-full h-64 object-contain mb-4"
              />

              {GetProductqty(parseInt(Params.id as string)) === 0 ? (
                <Button
                  onClick={() => HandleIncreaseProduct(parseInt(Params.id as string))}
                  className="w-full px-4 py-2 !rounded-md"
                  variant="primary"
                >
                  افزودن به سبد خرید
                </Button>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-2 w-full mb-2">
                    <Button
                      onClick={() => HandleIncreaseProduct(parseInt(Params.id as string))}
                      className="w-full px-2 py-1"
                      variant="primary"
                    >
                      +
                    </Button>
                    <span className="flex justify-center items-center text-lg">
                      {GetProductqty(parseInt(Params.id as string))}
                    </span>
                    <Button
                      onClick={() => RemoveFromCart(parseInt(Params.id as string))}
                      className="w-full px-2 py-1"
                      variant="primary"
                    >
                      -
                    </Button>
                  </div>
                  <Button
                    onClick={() => RemoveProduct(parseInt(Params.id as string))}
                    className="w-full px-4 py-2"
                    variant="danger"
                  >
                    حذف از سبد خرید
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </ShopContainer>
  );
}

export default ProductPage;
