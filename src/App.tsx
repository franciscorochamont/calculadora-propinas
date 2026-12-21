 import MenuItem from "./components/MenuItem";
import OrderContents from "./components/OrderContents";
import { menuItems } from "./data/db";
import useOrder from "./hooks/useOrder";
import OrderTotals from './components/OrderTotals';
import TipPercetageForm from "./components/TipPercetageForm";

function App() {

    // Hook para la orden
    const { order,addItem,deleteItem, tip, setTip, saveOrder } = useOrder()

  return (
    <>
        <header className="bg-teal-500 py-5">
            <h1 className="text-center font-black text-4xl">Calculadora de Propinas y Consumos</h1>
        </header>
        <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2">
            <div className="p-5">
               <h2 className="text-4xl font-black">Menu</h2>
               <div className="space-y-3 mt-10">
                {/* Mapeo de los items del menu*/}
                    {menuItems.map((items) => (
                        <MenuItem
                            key={items.id}
                            item={items}
                            addItem={addItem}
                        />
                    ))}
               </div>
            </div>
            <div className="border border-dashed border-gray-300 p-5 rounded-lg space-y-10">
                {order.length > 0 
                ? (
                    <>
                        <OrderContents 
                            order={order}
                            deleteItem={deleteItem}
                        />
                        <TipPercetageForm 
                            tip={tip}
                            setTip={setTip}
                            />
                        <OrderTotals 
                            tip={tip}
                            order={order}
                            saveOrder={saveOrder}
                        />
                    
                    </>
                    ) 
                : 
                    <p className="text-center">La order esta vacia</p>
                }
            </div>
        </main>
    </>
  )
}

export default App
