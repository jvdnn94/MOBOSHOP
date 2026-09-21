import { IProducts } from "../../types/services";

type IProductItem = IProducts;

export function CarouselItem({ image, description, title }: IProductItem) {
  return (
    
    <div className="bg-gray-900/50 rounded-lg shadow-md flex flex-col md:flex-row items-center gap-4 w-full h-full p-4">
      {/* تصویر محصول */}

      
      <div className="flex-shrink-0 w-full md:w-1/3 flex justify-center items-center h-[220px] sm:h-[260px] md:h-[320px] lg:h-[400px]">
        <img
          src={image}
          alt={title}
          className="object-contain max-w-full max-h-full"
        />
      </div>

      {/* توضیحات و عنوان */}
      <div className="flex flex-col justify-between flex-1 h-full overflow-hidden">
        <h2 className="text-lg sm:text-xl font-bold text-left mb-2 line-clamp-2 text-white">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-left line-clamp-4 flex-1 text-gray-300">
          {description}
        </p>
      </div>
    </div>
  );
}
