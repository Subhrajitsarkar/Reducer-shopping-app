import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { uiActions } from './uiSlice';

const initialState = {
    cartIsVisible: false,
    items: [],
    totalQuantity: 0,
    changed: false,
};

export const sendCartData = createAsyncThunk(
    'cart/sendCartData',
    async (cart, thunkAPI) => {
        thunkAPI.dispatch(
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

            thunkAPI.dispatch(
                uiActions.showNotification({
                    status: 'success',
                    title: 'Success!',
                    message: 'Sent cart data successfully!',
                })
            );
            setTimeout(() => {
                thunkAPI.dispatch(uiActions.hideNotification());
            }, 3000);

            return await response.json();
        } catch (error) {
            thunkAPI.dispatch(
                uiActions.showNotification({
                    status: 'error',
                    title: 'Error!',
                    message: 'Sending cart data failed!',
                })
            );
            setTimeout(() => {
                thunkAPI.dispatch(uiActions.hideNotification());
            }, 3000);

            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        toggleCart(state) {
            state.cartIsVisible = !state.cartIsVisible;
        },
        addItemToCart(state, action) {
            const newItem = action.payload;
            const existingItem = state.items.find((item) => item.id === newItem.id);
            state.totalQuantity++;
            state.changed = true;
            if (!existingItem) {
                state.items.push({
                    id: newItem.id,
                    price: newItem.price,
                    quantity: 1,
                    total: newItem.price,
                    title: newItem.title,
                });
            } else {
                existingItem.quantity++;
                existingItem.total = existingItem.total + newItem.price;
            }
        },
        removeItemFromCart(state, action) {
            const id = action.payload;
            const existingItem = state.items.find((item) => item.id === id);
            if (!existingItem) {
                return;
            }
            state.totalQuantity--;
            state.changed = true;
            if (existingItem.quantity === 1) {
                state.items = state.items.filter((item) => item.id !== id);
            } else {
                existingItem.quantity--;
                existingItem.total = existingItem.total - existingItem.price;
            }
        },
        replaceCart(state, action) {
            state.items = action.payload.items || [];
            state.totalQuantity = action.payload.totalQuantity || 0;
            state.changed = false;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(sendCartData.fulfilled, (state, action) => {
            state.changed = false;
        });

        builder.addCase(sendCartData.rejected, (state, action) => {
            // nothing to change in cart state on error; handled via notifications
        });
    },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
