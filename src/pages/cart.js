import CartProducts from '../components/CartProducts'
import Payment from '../components/Payment'
import Window from '../components/Window'

const Cart = () => {
  return (
    <div className='cart-container'>
      <CartProducts />
      <Payment />
      <Window />
    </div>
  );
};

export default Cart;