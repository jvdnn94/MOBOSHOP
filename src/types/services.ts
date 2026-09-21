

export interface IProducts {
  id: string
  title: string
  price: number
  description: string
  image: string
  rating: IProductsRating
}

export interface IProductsRating {
  rate: number
  count: number
}
export interface ICartItem {
    id: number,
    qty: number
}

