import { createContext, useReducer } from "react";

const CartContext = createContext({
  items: [],
  addItems: (item) => {},
  removeItem: (id) => {}
});



const StateReducer = (state, action) => {
  if (action.type === 'AddItem') {
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.item.id
    );

    const updatedItems = [...state.items];

    if (existingCartItemIndex > -1) {
      const existingItem = state.items[existingCartItemIndex];
      const updatedItem = {
        ...existingItem,
        quantity: existingItem.quantity + 1
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      updatedItems.push({ ...action.item, quantity: 1 });
    }
    return { ...state, items: updatedItems };
  }

  if (action.type === 'removeItem') {
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.id
    );
    const existingCartItem = state.items[existingCartItemIndex];

    const updatedItems = [...state.items];

    if (existingCartItem.quantity === 1) {
      updatedItems.splice(existingCartItemIndex, 1);
    } else {
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity - 1
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    }

    return { ...state, items: updatedItems };
  }

  return state;
};

export const CardContextProvider = ({ children }) => {
  const [cart, dispatchCartAction] = useReducer(StateReducer, { items: [] });

  function addItems(item) {
    dispatchCartAction({ type: 'AddItem', item });
  }
  function removeItem(id) {
    dispatchCartAction({ type: 'removeItem', id });
  }

  const cartContext = {
    items: cart.items,
    addItems,
    removeItem
  };

  console.log(cartContext);

  return (
    <CartContext.Provider value={cartContext}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
