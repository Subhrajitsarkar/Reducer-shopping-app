import Cart from './components/Cart/Cart';
import Layout from './components/Layout/Layout';
import Products from './components/Shop/Products';
import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { uiActions } from './store/uiSlice';

function App() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const isInitial = useRef(true);

  useEffect(() => {
    const sendCartData = async () => {
      dispatch(
        uiActions.showNotification({
          status: 'pending',
          title: 'Sending...',
          message: 'Sending cart data!',
        })
      );

      try {
        const response = await fetch(
          'https://react-http-8cc91-default-rtdb.firebaseio.com/cart.json',
          {
            method: 'PUT',
            body: JSON.stringify({ items: cart.items, totalQuantity: cart.totalQuantity }),
          }
        );

        if (!response.ok) {
          throw new Error('Sending cart data failed.');
        }

        dispatch(
          uiActions.showNotification({
            status: 'success',
            title: 'Success!',
            message: 'Sent cart data successfully!',
          })
        );
        setTimeout(() => {
          dispatch(uiActions.hideNotification());
        }, 3000);
      } catch (error) {
        dispatch(
          uiActions.showNotification({
            status: 'error',
            title: 'Error!',
            message: 'Sending cart data failed!',
          })
        );
        setTimeout(() => {
          dispatch(uiActions.hideNotification());
        }, 3000);
      }
    };

    if (isInitial.current) {
      isInitial.current = false;
      return;
    }

    sendCartData();
  }, [cart, dispatch]);

  return (
    <Layout>
      <Cart />
      <Products />
    </Layout>
  );
}

export default App;
