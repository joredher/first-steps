import { useState } from "react";
import styles from './ItemCounter.module.css'
// import './ItemCounter.css'


interface Props {
    name: string;
    quantity?: number;
}




export const ItemCounter = ({ name, quantity = 1 }: Props) => {

  const [count, setCount] = useState(quantity);


  // function handleClick (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
  //     console.log('Button clicked');
  // }

  const increment = () => {
    console.log('Increment button clicked From Test');

    setCount(prev => prev + 1)
  };
  const decrement = () => {
    console.log('Decrement button clicked From Test');
    
    if (count <= 1) return;
    
    setCount(prev => prev - 1) 
  };

  return (
    <section className={styles['item-row']}>
            <span className={
              styles['text-weight']
            }
                style={{
                  color: count === 1 ? 'red' : 'black'
                }}
            >{name}</span>
            <button
              onClick={() => increment()}>+1</button>
            <span>{count}</span>
            <button onClick={() => decrement()}>-1</button>
    </section>
  )
}
