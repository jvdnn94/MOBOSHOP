import { createContext, ReactNode, useContext } from "react";
import { UseLocalStorage } from "../hooks/UseLocalstorage";

interface IShopCartProvider {
    children: ReactNode
}

interface ICartItem {
    id: number,
    qty: number
}

interface IShopCartContext {
    CartItems: ICartItem[],
    HandleIncreaseProduct: (id: number) => void;
    RemoveFromCart: (id: number) => void;
    GetProductqty: (id: number) => number;
    RemoveProduct: (id: number) => void;
    CartQty: number;
}
export const ShopCartContext = createContext({} as IShopCartContext);

export const useShopCartContext = () => {
    return (

        useContext(ShopCartContext)
    )
}

export function ShopCartProvider({ children }: IShopCartProvider): ReactNode {

    const [CartItems, setCartItems] = UseLocalStorage<ICartItem[]>("CartItems", []);



    const HandleIncreaseProduct = (ItemId: number) => {
        if (!CartItems?.find((item) => item.id === ItemId))
            return setCartItems([...CartItems, { id: ItemId, qty: 1 }]);
        else
            return (setCartItems(CartItems.map((item) => {
                if (item.id === ItemId) return { ...item, qty: item.qty + 1 }
                else return item
            })))
        console.log(CartItems)
    }

    const RemoveFromCart = (ItemId: number) => {
        setCartItems((currentItems) => {
            const SelectItems = currentItems.find((item) => item.id === ItemId);
            if (SelectItems?.qty === 1) {
                return currentItems.filter((item) => item.id !== ItemId);
            } else {
                return currentItems.map((item) => {
                    if (item.id === ItemId) {
                        return { ...item, qty: item.qty - 1 }
                    } else {
                        return item;
                    }
                })
            }
        })
    }

    const GetProductqty = (ItemId: number) => {
        return (
            CartItems.find((item) => item.id === ItemId)?.qty || 0
        )
    }

    const RemoveProduct = (ItemId: number) => {
        setCartItems(CartItems.filter((Item) => Item.id != ItemId))
    }

    const CartQty = CartItems.reduce((TotalQty, item) => TotalQty + item.qty, 0)

    return (
        <ShopCartContext.Provider value={{ CartItems, HandleIncreaseProduct, RemoveFromCart, GetProductqty, RemoveProduct, CartQty }}>
            {children}
        </ShopCartContext.Provider>
    );
}


