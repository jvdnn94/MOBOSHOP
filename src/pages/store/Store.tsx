import { ProductItem } from "../../components/productItem/ProductItem";
import ShopContainer from "../../components/container/Container";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetProductsData } from "../../services/api";
import { IProducts } from "../../types/services";

export function Store() {
  const [ShopTProducts, setShopTProducts] = useState<IProducts[]>([]);

  useEffect(() => {
    GetProductsData().then((resault) => {
      setShopTProducts(resault);
    });
  }, []);

  return (
    <div className="bg-slate-500 pb-10 pt-24 px-2">
      <ShopContainer>
        <div>
          <h1 className="text-right text-xl sm:text-2xl font-semibold mb-4">
            جدیدترین محصولات
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {ShopTProducts.map((item) => (
              <Link key={item.id} to={`/productpage/${item.id}`}>
                <ProductItem {...item} />
              </Link>
            ))}
          </div>
        </div>
      </ShopContainer>
    </div>
  );
}
