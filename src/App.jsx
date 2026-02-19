import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        // 1️⃣ filter price >= 10
        const filtered = data.products.filter(
          (prod) => prod.price >= 50
        );
        setProducts(filtered);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <><h1> Products List price above 50</h1>
      <table border="2" cellPadding="10">
        <tbody>
          {/* ID */}
          <tr>
            <th>ID</th>
            {products.map((prod) => (
              <td key={prod.id}>{prod.id}</td>
            ))}
          </tr>

          {/* Title */}
          <tr>
            <th>Title</th>
            {products.map((prod) => (
              <td key={prod.id}>{prod.title}</td>
            ))}
          </tr>

          {/* Price */}
          <tr>
            <th>Price (₹)</th>
            {products.map((prod) => (
              <td key={prod.id}>₹{prod.price}</td>
            ))}
          </tr>

          {/* Rating */}
          <tr>
            <th>Rating</th>
            {products.map((prod) => (
              <td key={prod.id}>{prod.rating} ⭐</td>
            ))}
          </tr>

          {/* Return Policy */}
          <tr>
            <th>Return Policy</th>
            {products.map((prod) => (
              <td key={prod.id}>
                {prod.returnPolicy || "7 Days Return"}
              </td>
            ))}
          </tr>

          {/* Shipping Information */}
          <tr>
            <th>Shipping</th>
            {products.map((prod) => (
              <td key={prod.id}>
                {prod.shippingInformation || "Free Delivery"}
              </td>
            ))}
          </tr>

          {/* Thumbnail */}
          <tr>
            <th>Thumbnail</th>
            {products.map((prod) => (
              <td key={prod.id}>
                {/* 2️⃣ click image → open in new tab */}
                <a
                  href={prod.thumbnail}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={prod.thumbnail}
                    alt={prod.title}
                    width="60"
                    style={{ cursor: "pointer" }}
                  />
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default App;