import type { MenuItem } from "../types";

type MenuItemProps = {
    item: MenuItem;
}

export default function MenuItem({ item }: MenuItemProps ) {
  return (
    <button
        className="flex justify-between w-full border-2 border-teal-400 hover:bg-teal-100 p-3
        cursor-pointer"
    >
        <p>{item.name}</p>
        <p className="font-black">${item.price}</p> 
    </button>
  )
}

