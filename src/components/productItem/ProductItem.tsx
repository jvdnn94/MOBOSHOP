import { IProducts } from "../../types/services";

export function ProductItem({ image, description, title, price }: IProducts) {
    return (
        <div className="bg-gray-900/70 text-white shadow-lg/30 rounded-lg border border-gray-700 flex flex-col overflow-hidden h-full md:h-[420px] min-h-[380px] sm:min-h-[400px] md:min-h-[320px] transition-transform duration-300 hover:scale-105">

            {/* تصویر محصول */}
            <div className="flex justify-center items-center h-40 sm:h-48 md:h-36 p-2 bg-gray-900/80  mx-2 my-1 rounded-lg">
                <img
                    src={image}
                    alt={title}
                    className="object-contain max-h-full max-w-full rounded-md"
                />
            </div>

            {/* عنوان محصول */}
            <div className="px-4 py-2 flex-1 flex flex-col justify-between">
                <h2 className="font-semibold text-right text-lg sm:text-xl line-clamp-2">
                    {title}
                </h2>
                <p className="text-sm text-gray-300 text-right mt-2 line-clamp-3">
                    {description}
                </p>
            </div>

            {/* قیمت */}
            <div className="px-4 py-3 bg-gray-900/60 flex justify-between items-center mx-2 mb-1 rounded-lg">
                <div className="flex items-center gap-1">
                    <span className="text-gray-300">تومان</span>
                    <h2 className="font-bold text-green-400">{price}</h2>
                </div>
                <span className="text-gray-300">:قیمت</span>

            </div>
        </div>
    );
}
