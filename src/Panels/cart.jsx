/*import { Link } from "react-router-dom";

const Cart = () => {
  // Mock items in the cart
  const cartItems = [
    { id: 1, title: "Advanced Node.js Backend", price: 49.99 },
    { id: 2, title: "Figma Masterclass", price: 39.99 }
  ];

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={{ padding: "40px 20px", color: "lightblue", textAlign: "left", maxWidth: "800px", margin: "0 auto", minHeight: "70vh" }}>
      <h2 style={{ color: "var(--text-h)", marginBottom: "30px", fontSize: "2.5rem" }}>Shopping Cart</h2>
      
      {cartItems.length > 0 ? (
        <div>
          {cartItems.map(item => (
            <div key={item.id} style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              background: "rgba(51, 78, 234, 0.3)", 
              padding: "20px 30px", 
              borderRadius: "8px", 
              marginBottom: "15px", 
              border: "1px solid var(--border)", 
              backdropFilter: "blur(15px)" 
            }}>
              <h3 style={{ margin: 0, color: "#fff" }}>{item.title}</h3>
              <p style={{ margin: 0, fontSize: "1.5rem", color: "lightgreen", fontWeight: "bold" }}>${item.price}</p>
            </div>
          ))}
          
          <div style={{ textAlign: "right", marginTop: "30px", fontSize: "1.5rem", padding: "20px", background: "rgba(0,0,0,0.3)", borderRadius: "8px" }}>
            <strong>Total Amount: <span style={{ color: "white", marginLeft: "15px" }}>${total.toFixed(2)}</span></strong>
          </div>
          
          <div style={{ textAlign: "right", marginTop: "20px" }}>
            <button className="use-template-btn" style={{ fontSize: "1.2rem", padding: "15px 30px", backgroundColor: "#ea1394", color: "white" }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "50px", background: "rgba(51, 78, 234, 0.3)", borderRadius: "10px" }}>
          <h3>Your cart is currently empty.</h3>
          <br/>
          <Link to="/courses" className="use-template-btn">Browse Courses</Link>
        </div>
      )}
    </div>
  );
};

export default Cart;*/
/*import { useState } from "react"; 
import { Link } from "react-router-dom"; 

const Cart = () => {

  const [cartItems, setCartItems] = useState([
    { id: 1, title: "Advanced Node.js Backend", price: 49.99 },
    { id: 2, title: "Figma Masterclass", price: 39.99 }
  ]);

 
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <div style={{ padding: "40px 20px", color: "lightblue", textAlign: "left", maxWidth: "800px", margin: "0 auto", minHeight: "70vh" }}>
      <h2 style={{ color: "var(--text-h)", marginBottom: "30px", fontSize: "2.5rem" }}>Shopping Cart</h2>
      
      {cartItems.length > 0 ? (
        <div>
          {cartItems.map(item => (
            <div key={item.id} style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              background: "rgba(51, 78, 234, 0.3)", 
              padding: "20px 30px", 
              borderRadius: "8px", 
              marginBottom: "15px", 
              border: "1px solid var(--border)", 
              backdropFilter: "blur(15px)" 
            }}>
              <div>
                <h3 style={{ margin: 0, color: "#fff" }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: "1.5rem", color: "lightgreen", fontWeight: "bold" }}>${item.price}</p>
              </div>
              

              <button 
                onClick={() => removeItem(item.id)}
                style={{ 
                  background: "rgba(255, 0, 0, 0.2)", 
                  border: "1px solid red", 
                  color: "white", 
                  padding: "8px 15px", 
                  borderRadius: "5px", 
                  cursor: "pointer" 
                }}
              >
                Remove
              </button>
            </div>
          ))}
          
          <div style={{ textAlign: "right", marginTop: "30px", fontSize: "1.5rem", padding: "20px", background: "rgba(0,0,0,0.3)", borderRadius: "8px" }}>
            <strong>Total Amount: <span style={{ color: "white", marginLeft: "15px" }}>${total.toFixed(2)}</span></strong>
          </div>
          
          <div style={{ textAlign: "right", marginTop: "20px" }}>
            <button className="use-template-btn" style={{ fontSize: "1.2rem", padding: "15px 30px", backgroundColor: "#ea1394", color: "white" }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "50px", background: "rgba(51, 78, 234, 0.3)", borderRadius: "10px" }}>
          <h3>Your cart is currently empty.</h3>
          <br/>
          <Link to="/courses" className="use-template-btn" style={{textDecoration: 'none', color: 'white', background: '#334eea', padding: '10px 20px', borderRadius: '5px'}}>
            Browse Courses
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;*/
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Cart = () => {

  const [cartItems, setCartItems] = useState([]);

 
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };


  const handleBuy = () => {
    alert("Purchase Successful 🎉");
    localStorage.removeItem("cart");
    setCartItems([]);
  };

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={{
      padding: "40px 20px",
      maxWidth: "800px",
      margin: "0 auto",
      minHeight: "70vh"
    }}>

      <h2 style={{ marginBottom: "30px", fontSize: "2.5rem" }}>
        🛒 Shopping Cart
      </h2>

      {cartItems.length > 0 ? (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "20px",
              marginBottom: "15px",
              background: "rgba(0,0,0,0.3)",
              borderRadius: "10px"
            }}>
              <div>
                <h3>{item.title}</h3>
                <p style={{ color: "lightgreen" }}>Rs{item.price}</p>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <div style={{ textAlign: "right", marginTop: "20px" }}>
            <strong>Total: Rs{total.toFixed(2)}</strong>
          </div>

          <div style={{ textAlign: "right", marginTop: "20px" }}>
            <button
              onClick={handleBuy}
              style={{
                padding: "15px 30px",
                background: "#ea1394",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Buy Now 🚀
            </button>
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <h3>Your cart is empty 🐧 </h3>
          {/* <img className="miku5" src="src\assets\hatsune-miku.gif"></img> */}
          <Link to="/courses" className="use-template-btn">
            Browse Courses
          </Link>
        </div>
        
      )}

    </div>
  );
};

export default Cart;