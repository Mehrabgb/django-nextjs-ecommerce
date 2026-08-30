'use client'

import { useState } from 'react'
import ProductItem from '@/components/producs/products_item'
import GetProducts from '../../data/products/get_products'

export default function FiltredProducts({ initialProducts , exists}) {
  const [products, setProducts] = useState(initialProducts)
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('1')

  async function handleCategoryChange(e) {
    const value = e.target.value
    setCategory(value)
    if (value) {
        const products=await GetProducts({sort:sort,category:value})
        setProducts(products)
    }}

  async function  handleSortChange(e) {
    const value = e.target.value
    setSort(value)

    if (value) {
        const products=await GetProducts({sort:value,category:category})
        setProducts(products)
    }

    
  }

  return (
    <div>
      <select className="px-5 m-8 flex-1 rounded-lg bg-orange-500 px-4 py-2 text-gray-900 transition hover:bg-orange-400 text-lg" value={category} onChange={handleCategoryChange}>
        <option value="all">All</option>
        <option value="Fashion">Fashion</option>
        <option value="Home">Home</option>
        <option value="Electronics">Electronics</option>
      </select>
      <select className="px-5 m-8 flex-1 rounded-lg bg-orange-500 px-4 py-2 text-gray-900 transition hover:bg-orange-400 text-lg" value={sort} onChange={handleSortChange}>
        <option value="1">Most recent</option>
        <option value="4">Most sales</option>s
        <option value="2">Hight to low</option>
        <option value="3">Low to high</option>
      </select>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map(product => <ProductItem key={product.id} exists={exists} product={product}/>)}
        </ul>
    </div>
  )
}