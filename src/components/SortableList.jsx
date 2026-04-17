import { useState } from 'react'

function SortableList() {
  const products = [
    { id: 1, name: 'Phone', price: 550 },
    { id: 2, name: 'Laptop', price: 1200 },
    { id: 3, name: 'Headphones', price: 140 },
    { id: 4, name: 'Keyboard', price: 80 },
  ]
  const [sortOrder, setSortOrder] = useState('asc')

  const sortedProducts = [...products].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.price - b.price
    }

    return b.price - a.price
  })

  return (
    <div className="challenge-content">
      <div className="row">
        <label htmlFor="sort-order">Sort by price:</label>
        <select
          id="sort-order"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      <ul>
        {sortedProducts.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SortableList