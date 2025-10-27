import React, { useState } from "react";

function MyComponent() {

    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [comment, setComment] = useState("");
    const [payment, setPayment] = useState("");
    const [shipping, setShipping] = useState("");

    const handleNameChange = (e) => {
        setName(e.target.value); 
    }

    const handleCommentChange = (e) => {
        setComment(e.target.value);
    }
   
    const handlePaymentChange = (e) => {
        setPayment(e.target.value);
    }

    const handleShippingChange = (e) => {
        setShipping(e.target.value);
    }
    const handleQuantityChange = (e) => {
        setQuantity(e.target.value);
    }
    return (
        <div>
            <input value = {name} onChange={handleNameChange} />
            <p>Your name is: {name}</p>
            <input type="number" value={quantity} onChange={handleQuantityChange} />
            <p>Quantity: {quantity}</p>
            <textarea value={comment} onChange={handleCommentChange} />
            <p>Your comment is: {comment}</p>
            <select value={payment} onChange={handlePaymentChange}>
                <option value="">Select Payment Method</option>
                <option value="creditCard">Credit Card</option>
                <option value="debitCard">Debit Card</option>
                <option value="UPI">UPI</option>

            </select>
            <p>Your selected payment method is: {payment}</p>

            <label>
                <input type="radio"  value="Pickup" 
                checked = {shipping === "Pickup"}
                onChange={handleShippingChange} />
                Pick Up
            </label>
            <br />
            <label>
                <input type="radio" value="Delivery" checked = {shipping === "Delivery"} onChange={handleShippingChange} />
                Delivery
            </label>

            <p>Your selected shipping method is: {shipping}</p>


        </div>
    );

}

export default MyComponent;