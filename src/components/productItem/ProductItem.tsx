// import React from "react";
import { IProducts } from "../../types/services";
// type IProductItem = IProducts;
export function ProductItem({ image, description, title, price }: IProducts) {
    return (
        <div className="shadow rounded-md border mt-3 py-5 bg-blue-200 h-[480px] sm:h-[400px] md:h-[320px] " >
            <img
                className=" border shadow h-28 w-32 "
                src={image}
            />
            <div className="flex flex-row-reverse justify-between px-2 my-2">
                <p className="font-bold">:عنوان محصول</p>
                <h2 className="font-semibold">{title}</h2>

            </div>

            <div className="px-4 my-2">
                <p className="line-clamp-2 text-right">{description}    </p>
            </div>
            <div className="flex justify-between flex-row-reverse px-5">

                <span>:قیمت</span>
                <div className="flex justify-between flex-row-reverse">
                <h2 className="font-bold"> {price}</h2>
                
                <span>تومان</span>
                </div>
            </div>

        </div>
    )
}