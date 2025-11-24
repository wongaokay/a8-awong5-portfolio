import React, { useState } from 'react';
import { VscAdd, VscChromeMinimize} from 'react-icons/vsc';

function ProductQuantity() {
    const [amount, setAmount] = useState(0);
    const increment = () => {
      if (amount < 10) {
        setAmount(amount + 1);
        }
      };
    const decrement = () => {
        if (amount > 0) {
          setAmount(amount - 1);
        }
      };

    return (
      <div>
            <VscChromeMinimize onClick={decrement} />
	        <span>{amount}</span>
	        <VscAdd onClick={increment} />
      </div>
     );
}

export default ProductQuantity;
