export type Product = {
  id: string
  name: string
  price: number
  description: string
  image: string
  category: string
  sizes: string[]
}

export type CartItem = {
  product: Product
  quantity: number
  size: string
}
