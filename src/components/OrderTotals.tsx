import { useMemo } from "react";
import type { OrderItem } from "../types";
import { formatCurrency } from "../helpers";

type OrderTotalsProps = {
    order: OrderItem[]
    tip: number
    saveOrder: () => void
}

/*
* useMemo es un hook que se usar para memorizar un valor
* y que se ejecuta cuando el valor de las dependencias cambie
*/

export default function OrderTotals({ order, tip, saveOrder }: OrderTotalsProps) {

    const subtotal = useMemo(() => 
        order.reduce((total, item) => total + (item.quantity * item.price), 0),
    [order])

    const tipAmount = useMemo(() => subtotal * tip, [tip, order])
    const total = useMemo(() => subtotal + tipAmount , [tip, order])

  return (
    <>
        <div className="space-y-3">
            <h2 className="font-black text-2xl">Totales y Propinas</h2>
            <p>Subtotal a pagar: {''}
                <span className="font-bold">{formatCurrency(subtotal)}</span>
            </p>
            <p>Propina: {''}
                <span className="font-bold">{formatCurrency(tipAmount)}</span>
            </p>
            <p>Total a pagar: {''}
                <span className="font-bold">{formatCurrency(total)}</span>
            </p>
        </div>
        <button 
            className="w-full bg-black text-white p-3 uppercase font-bold mt-10 cursor-pointer"
            onClick={saveOrder}
        >
            Guardar Order    
        </button>
    </>
  )
}
