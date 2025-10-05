import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const initialState = {
    cartItems: [],
}

function cartReduce(state, action) {
    switch (action.type) {
        case 'ADD_TO_CART':
            const existing = state.cartItems.find(item => item.id === action.payload.id);
            if (existing) {
                return {
                    ...state,
                    cartItems: state.cartItems.map(item => item.id === action.payload.id ? { ...item, quantity: item.quantity } : item

                    ),
                };
            } else {
                return {
                    ...state,
                    cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }],
                };
            }

        case 'REMOVE_FROM_CART':
            return {
                ...state,
                cartItems: state.cartItems.filter(item => item.id !== action.payload),
            };
        case 'INCREASE_QUANTITY':
            return {
                ...state,
                cartItems: state.cartItems.map(item => item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item),
            };
        case 'DECREASE_QUANTITY':
            return {
                ...state,
                cartItems: state.cartItems.map(item => item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
                ).filter(item => item.quantity > 0),
            }
        default:
            return state;
    }
}

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReduce, initialState);

    return (
        <CartContext.Provider value={{ ...state, dispatch }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    return useContext(CartContext);
}