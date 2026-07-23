import {ItemCounter} from "./shopping-cart/ItemCounter";


interface ItemInCart {
     productName: string;
     quantity: number;
     slug?: string;
}

const itemsInCart: ItemInCart[] = [
    { productName: 'Pixel 8', quantity: 10, slug: 'pixel-8' },
    { productName: 'Pixel 10', quantity: 5, slug: 'pixel-10' },
     { productName: 'iPhone 13', quantity: 2, slug: 'iphone-13' },
     { productName: 'Samsung Galaxy S21', quantity: 3, slug: 'samsung-galaxy-s21' },
]

export function FirstStepsApp(){
   return ( <>

        <h1>Carrito de Compras</h1>

        {itemsInCart.map(({productName, quantity, slug}, index) => (
            <ItemCounter name={productName} quantity={quantity} key={slug}></ItemCounter>
        ))}
        {/* <ItemCounter name="Pixel 10" quantity={5}></ItemCounter> 
        <ItemCounter name="iPhone 13" quantity={2}></ItemCounter>  
        <ItemCounter name="Samsung Galaxy S21" quantity={3}></ItemCounter>   */}

        {/* <h1>Hola Mundo</h1>
        <p>Esto es un parrafo</p>

        <button>Click</button>

        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
         */}
    </>)
}