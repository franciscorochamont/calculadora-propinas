import type { MenuItem, OrderItem } from "../types";
import { formatCurrency } from '../helpers/index';

type OrderContentsProps = {
    order: OrderItem[],
    deleteItem: (id: MenuItem['id']) => void
}

export default function OrderContents({ order,deleteItem } : OrderContentsProps) {
  return (
    <div>
        <h2 className="font-black text-4xl">Consumo</h2>
        <div className="space-y-3 mt-10">
            {order.map((item) => (
                    <div 
                        key={item.id}
                        className="flex justify-between items-center border-t border-gray-200
                        py-3 last-of-type:border-b"
                    >
                        <div>
                            <p className="text-lg">
                                { item.name} - {formatCurrency(item.price)}
                            </p>
                            <p className="font-black">
                                Cantidad: {item.quantity}
                                - {formatCurrency(item.price * item.quantity)}
                            </p>
                        </div>
                        <button 
                            className="bg-red-500 text-white h-8 w-8 rounded-full cursor-pointer"
                            onClick={() => deleteItem(item.id)}
                        >
                            X
                        </button>
                    </div>
                ))}
        </div>
    </div>
  )
}
