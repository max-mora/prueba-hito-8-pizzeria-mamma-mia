import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

const Cart = () => {
  const { cart, total, increase, decrease, clearCart } =
    useContext(CartContext);

  const { token } = useContext(UserContext);

  const [success, setSuccess] = useState(false);

  const checkout = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/checkouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cart }),
      });

      if (res.ok) {
        clearCart();        
        setSuccess(true);   
      } else {
        alert("Error al realizar la compra");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4">🛒 Carrito</h2>

      {cart.length === 0 ? (
        success ? (
          <div className="alert alert-success">
            🎉 Compra realizada con éxito!
          </div>
        ) : (
          <p>No hay productos en el carrito.</p>
        )
      ) : (
        <>
          {cart.map((pizza) => (
            <div
              key={pizza.id}
              className="d-flex justify-content-between align-items-center border-bottom py-3"
            >
              <div className="d-flex align-items-center gap-3">
                <img
                  src={pizza.img}
                  alt={pizza.name}
                  width="70"
                  className="rounded"
                />
                <div>
                  <h6 className="mb-1 text-capitalize">{pizza.name}</h6>
                  <p className="mb-0">${pizza.price}</p>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => decrease(pizza.id)}
                >
                  -
                </button>

                <span>{pizza.count}</span>

                <button
                  className="btn btn-outline-success btn-sm"
                  onClick={() => increase(pizza.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <h4 className="mt-4">Total: ${total}</h4>

          <button
            className="btn btn-dark mt-3"
            disabled={!token}
            onClick={checkout}
          >
            Pagar
          </button>

          {!token && (
            <p className="text-danger mt-2">
              Debes iniciar sesión para realizar la compra.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Cart;



