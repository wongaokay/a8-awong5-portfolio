import React, { useState } from 'react';
import ProductRow from '../components/ProductRow.js';

function OrderPage({ products }) {
    return (
      <>
        <h2>Order</h2>
        <section>
        <article>
          <p class="centerButton">This page allows you to place your order for products in our shop.</p>
          <h3>Shop here:</h3>
              <table class="orderTable">
                <caption>Please only select one product per order.</caption>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Add to Cart</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((shopProduct, index) =>
                    <ProductRow item={shopProduct} key={index} />
                  )}
                </tbody>
              </table>
          </article>
        </section>
      </>
      );
}

export default OrderPage;
