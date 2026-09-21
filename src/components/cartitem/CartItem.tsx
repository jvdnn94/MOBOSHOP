import { useEffect, useState } from "react";
import Button from "../button/Button";
import { GetSingleProduct } from "../../services/api";
import { IProducts } from "../../types/services";
import { Link } from "react-router-dom";
import { useShopCartContext } from "../../context/shopContext";

interface ICartItem {
  id: number;
  qty: number;
}

export const CartItem = ({ id, qty }: ICartItem) => {
  const { HandleIncreaseProduct, RemoveFromCart, RemoveProduct } = useShopCartContext();
  const [product, setProduct] = useState<IProducts | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    GetSingleProduct(id)
      .then((res) => setProduct(res))
      .catch(() => {
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-between p-6 bg-gray-100 dark:bg-gray-800 rounded-xl animate-pulse">
        <div className="h-32 w-32 bg-gray-300 dark:bg-gray-700 rounded-lg" />
        <div className="flex-1 mr-4">
          <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-3" />
          <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-40" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-center">
        <p className="text-red-600 dark:text-red-400 font-medium">
          محصول یافت نشد یا حذف شده است!
        </p>
        <Button onClick={() => RemoveProduct(id)} variant="danger" className="mt-3">
          حذف از سبد
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row-reverse items-center sm:items-stretch justify-between gap-4 p-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
      {/* تصویر محصول */}
      <Link to={`/productpage/${id}`} className="flex-shrink-0">
        <img
          src={product.image}
          alt={product.title}
          className="w-28 h-28 sm:w-36 sm:h-36 object-contain rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-2 transition-transform hover:scale-105"
        />
      </Link>

      {/* جزئیات محصول و کنترل‌ها */}
      <div className="flex-1 flex flex-col justify-between text-right">
        <div>
          <Link to={`/productpage/${id}`}>
            <h3 className="font-bold text-lg text-gray-800 dark:text-white line-clamp-2 hover:text-green-600 dark:hover:text-green-400 transition">
              {product.title}
            </h3>
          </Link>

          <div className="mt-3 flex items-center justify-between sm:justify-start gap-4">
            {/* قیمت */}
            <div className="text-left sm:text-right">
              <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                {(product.price * qty).toLocaleString()}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 mr-1">تومان</span>
            </div>

            {/* دکمه‌های کنترل تعداد */}
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-xl overflow-hidden">
              <Button
                onClick={() => RemoveFromCart(id)}
                variant="primary"
                size="sm"
                className="rounded-none hover:bg-blue-700"
              >
                −
              </Button>

              <span className="px-5 py-2.5 text-lg font-semibold min-w-[60px] text-center bg-gray-50 dark:bg-gray-800">
                {qty}
              </span>

              <Button
                onClick={() => HandleIncreaseProduct(id)}
                variant="primary"
                size="sm"
                className="rounded-none hover:bg-blue-700"
              >
                +
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-4 sm:mt-0 self-end sm:self-start">
          <Button
            onClick={() => RemoveProduct(id)}
            variant="danger"
            size="sm"
            className="text-sm"
          >
            حذف از سبد
          </Button>
        </div>
      </div>
    </div>
  );
};