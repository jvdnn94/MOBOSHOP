import { IProducts } from "../../types/services";

type IProductItem = IProducts;

export function CarouselItem({ image, description, title }: IProductItem) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col md:flex-row items-center gap-4 h-64 md:h-48">
      {/* تصویر محصول */}
      <div className="flex-shrink-0 w-full md:w-1/3 flex justify-center h-full">
        <img
          src={image}
          alt={title}
          className="object-contain w-48 h-full sm:w-56 sm:h-full md:w-40"
        />
      </div>

      {/* توضیحات و عنوان */}
      <div className="w-full md:w-2/3 flex flex-col justify-between h-full ">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-right mb-2 line-clamp-2">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-right line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
}
