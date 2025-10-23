import { IProducts } from "../../types/services";

type IProductItem = IProducts;

export function CarouselItem({ image, description, title }: IProductItem) {
  return (
    <div className="bg-white rounded-lg shadow-md flex flex-col md:flex-row items-center gap-4 w-full max-w-full h-full">
      {/* تصویر محصول */}
      <div className="flex-shrink-0 w-full md:w-1/3 flex justify-center h-[140px]">
        <img
          src={image}
          alt={title}
          className="object-contain max-w-full h-auto"
        />
      </div>

      {/* توضیحات و عنوان */}
      <div className="flex flex-col justify-between h-full overflow-hidden flex-1">
        <h2 className="text-lg sm:text-xl font-bold text-left mb-2 line-clamp-2">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-left line-clamp-4">
          {description}
        </p>
      </div>
    </div>
  );
}
