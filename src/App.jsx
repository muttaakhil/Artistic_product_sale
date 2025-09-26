import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [artType, setArtType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [discount, setDiscount] = useState(false);
  const [payment, setPayment] = useState("");
  const [total, setTotal] = useState(null);
  const [error, setError] = useState("");

  // Prices for each art type
  const prices = {
    man: 1000,
    machine: 750,
    mixed: 1200,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let price = prices[artType] * quantity;

    // Apply discount for man-made art
    if (discount && artType === "man") {
      price = price - price * 0.1; // 10% discount
    }
    

    // if payment = card, add 5% charge
    if (payment === "card") {
      price = price + price * 0.05;
    }

    setTotal(price);
  };

  return (
    <div className="App">
      <h1> Artist Product Sale</h1>

      <form onSubmit={handleSubmit}>
        {/* Dropdown for Art Type */}
        <label>
          Choose Art Type:
          <select
            value={artType}
            onChange={(e) => setArtType(e.target.value)}
          >
            <option value="">-- Select --</option>
            <option value="man">Man-made Art (₹1000)</option>
            <option value="machine">Machine-made Art (₹750)</option>
            <option value="mixed">Mixed Art (₹1200)</option>
          </select>
        </label>
        <br /><br />

        {/* Quantity */}
        <label>
          Enter Quantity:
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>
        <br /><br />

        {/* Checkbox for Discount */}
        <label>
          <input
            type="checkbox"
            checked={discount}
            onChange={(e) => setDiscount(e.target.checked)}
          />
          Apply Discount (10% for Man-made Art)
        </label>
        
        <br /><br />

        {/* Radio buttons for Payment */}
        <label>Payment Method:</label><br />
        <label>
          <input
            type="radio"
            value="cash"
            checked={payment === "cash"}
            onChange={(e) => setPayment(e.target.value)}
          />
          Cash
        </label>
        <label>
          <input
            type="radio"
            value="card"
            checked={payment === "card"}
            onChange={(e) => setPayment(e.target.value)}
          />
          Card (+5% charge)
        </label>
        <br /><br />
        <label>
          <p><b>Leave a Note:</b></p>
          <textarea rows='4' cols='50'></textarea><br></br>
        </label>
        <br /><br />

        {/* Error Message */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Calculate Total</button>
      </form>

      {/* Display Total */}
      {total !== null && (
        <h2>Total Price: ₹{total.toFixed(2)}</h2>
      )}
    </div>
  );
}

export default App;
