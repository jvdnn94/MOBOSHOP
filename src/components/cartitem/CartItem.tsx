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
  const [CartProduct, setCartProduct] = useState<IProducts>();

  useEffect(() => {
    GetSingleProduct(id).then((res) => setCartProduct(res));
  }, [id]);

  return (
    <div className="flex flex-col sm:flex-row-reverse items-center sm:items-start justify-between border rounded-lg bg-white shadow-md p-4 mb-4">
      {/* تصویر محصول */}
      <Link to={`/productpage/${id}`} className="flex-shrink-0 mb-3 sm:mb-0 sm:mr-4">
        <img
          src={CartProduct?.image}
          alt={CartProduct?.title}
          className="h-28 w-28 sm:h-32 sm:w-32 object-contain rounded border"
        />
      </Link>

      {/* جزئیات و کنترل‌ها */}
      <div className="flex-1 w-full">
        <Link to={`/productpage/${id}`}>
          <h2 className="text-right font-semibold text-lg sm:text-xl mb-2">
            {CartProduct?.title}
          </h2>
        </Link>

        <div className="flex flex-row-reverse items-center justify-end gap-2 sm:gap-4">
          <Button
            onClick={() => RemoveProduct(id)}
            className="px-3 py-1 text-sm sm:text-base"
            variant="danger"
          >
            حذف
          </Button>

          <div className="flex items-center border rounded-md overflow-hidden">
            <Button
              onClick={() => HandleIncreaseProduct(id)}
              className="px-3 py-1 text-sm sm:text-base"
              variant="primary"
            >
              +
            </Button>
            <span className="px-4 text-center">{qty}</span>
            <Button
              onClick={() => RemoveFromCart(id)}
              className="px-3 py-1 text-sm sm:text-base"
              variant="primary"
            >
              -
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
