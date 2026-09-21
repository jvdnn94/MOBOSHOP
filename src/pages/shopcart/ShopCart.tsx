import ShopContainer from "../../components/container/Container";
import { CartItem } from "../../components/cartitem/CartItem";
import Button from "../../components/button/Button";
import { useShopCartContext } from "../../context/shopContext";
import { useEffect, useState } from "react";
import { IProducts } from "../../types/services";
import { GetProductsData } from "../../services/api";

export const ShopCart = () => {
  const { CartItems } = useShopCartContext();
  const [CartTotalProducts, setCartTotalProducts] = useState<IProducts[]>([]);

  useEffect(() => {
    GetProductsData().then((result) => {
      setCartTotalProducts(result);
    });
  }, []);

  function totalPrice(): number {
    return CartItems.reduce((acc, cartItem) => {
      const product = CartTotalProducts.find(
        (item) => Number(item.id) === cartItem.id
      );
      if (product) return acc + product.price * cartItem.qty;
      else return acc;
    }, 0);
  }

  return (
    <div className="bg-blue-50 min-h-[90vh] py-6 mt-16">
      <ShopContainer>
        {CartItems.length > 0 ? (
          <div className="flex flex-col md:flex-row gap-6">
            {/* بخش آیتم‌ها */}
            <div className="flex-1 space-y-4" dir="rtl">
              {CartItems.map((item) => (
                <CartItem key={item.id} {...item} />
              ))}
            </div>

            {/* بخش مجموع قیمت */}
            <div className="md:w-1/3" dir="rtl">
              <div className="bg-slate-200 rounded-lg shadow p-5 sticky top-6">
                <p className="text-lg font-semibold mb-3 text-right">
                  مبلغ قابل پرداخت:
                </p>
                <p className="text-xl font-bold text-green-600 mb-5 text-right">
                  {totalPrice().toLocaleString()} تومان
                </p>
                <Button
                  className="w-full py-3 text-lg"
                  variant="success"
                >
                  ثبت سفارش
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center text-center h-[70vh]">
            <p className="text-2xl text-gray-600">سبد خرید خالی است</p>
          </div>
        )}
      </ShopContainer>
    </div>
  );
};
