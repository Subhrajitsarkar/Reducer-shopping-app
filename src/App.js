import Cart from './components/Cart/Cart';
import Layout from './components/Layout/Layout';
import Products from './components/Shop/Products';
import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { uiActions } from './store/uiSlice';
import { cartActions } from './store/cartSlice';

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

    if (cart.changed) {
      sendCartData();
    }
  }, [cart, dispatch]);

  useEffect(() => {
    const fetchCartData = async () => {
      dispatch(
        uiActions.showNotification({
          status: 'pending',
          title: 'Sending...',
          message: 'Fetching cart data!',
        })
      );

      try {
        const response = await fetch('https://react-http-8cc91-default-rtdb.firebaseio.com/cart.json');
        if (!response.ok) {
          throw new Error('Could not fetch cart data!');
        }
        const data = await response.json();

        dispatch(
          cartActions.replaceCart({
            items: data && data.items ? data.items : [],
            totalQuantity: data && data.totalQuantity ? data.totalQuantity : 0,
          })
        );

        dispatch(
          uiActions.showNotification({
            status: 'success',
            title: 'Success!',
            message: 'Fetched cart data successfully!',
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
            message: 'Fetching cart data failed!',
          })
        );
        setTimeout(() => {
          dispatch(uiActions.hideNotification());
        }, 3000);
      }
    };

    fetchCartData();
  }, [dispatch]);

  return (
    <Layout>
      <Cart />
      <Products />
    </Layout>
  );
}

export default App;
