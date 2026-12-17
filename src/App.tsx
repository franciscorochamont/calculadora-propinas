import MenuItem from "./components/MenuItem";
import { menuItems } from "./data/db";

function App() {

  return (
    <>
        <header className="bg-teal-500 py-5">
            <h1 className="text-center font-black text-4xl">Calculadora de Propinas y Consumos</h1>
        </header>
        <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2">
            <div className="p-5">
               <h2 className="text-4xl font-black">Menu</h2>
               <div className="space-y-3 mt-10">
                    {menuItems.map((items) => (
                        <MenuItem
                            key={items.id}
                            item={items}
                        />
                    ))}
               </div>
            </div>
            <div>
                <h2>Consumo</h2>
            </div>
        </main>
    </>
  )
}

export default App
