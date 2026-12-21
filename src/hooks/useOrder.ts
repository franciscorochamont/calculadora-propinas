import { useState } from "react";
import type { MenuItem, OrderItem } from "../types";

/**
 * Un Custom Hook es una funcion que retorna un estado y una funcion para actualizar el estado
 */

export default function useOrder(){

    // Estado para la Orden
    // OrderItem[] es un array de los items de la orden
    const [order, setOrder] = useState<OrderItem[]>([])
    const [tip, setTip] = useState(0)

    // Funcion para agregar un item a la orden
    const addItem = (item: MenuItem) => {
        const itemExist = order.find((orderItem) => orderItem.id === item.id)
        if(itemExist){
            const updateOrder = order.map((orderItem) => orderItem.id === item.id
                ? {...orderItem,
                    quantity: orderItem.quantity + 1
                } : orderItem)
                setOrder(updateOrder)
        } else{
            const newItem = {
                ...item,
                quantity: 1
            }
            setOrder([...order, newItem])
        }
    }

    // Funcion para eliminar un Item de la Orden
    const deleteItem = (id: MenuItem['id']) => {
        setOrder(order.filter((item) => item.id !== id))
    }

    const saveOrder = () => {
        setOrder([])
        setTip(0)
    }


    return {
        order,
        addItem,
        deleteItem,
        tip,
        setTip,
        saveOrder
    }

}
