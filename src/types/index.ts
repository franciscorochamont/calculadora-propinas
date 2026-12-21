
export type MenuItem = {
    id: number;
    name: string;
    price: number
}
 
//Generic type para el item de la order
export type OrderItem = MenuItem & {
    quantity: number
}
