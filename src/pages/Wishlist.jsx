import React from 'react'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeItem } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'

const Wishlist = () => {
  const dispatch = useDispatch()
    const userWishlist = useSelector(state=>state.wishlistReducer)
        const userCart = useSelector(state => state.cartReducer)
    
        const handleCart =(product)=>{
            dispatch(addToCart(product))
            const existingProduct = userCart?.find(item=>item?.id == product.id)
              if(existingProduct){
                alert("Product Quantity Incremented...")
              }else{
                alert("Product Added to your Cart....")
              }
            }



  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className='px-5'>
        { userWishlist?.length>0 ?
          <>
          <h1 className='text-4xl font-bold text-blue-700'>My Whishlist</h1>
          <div className='grid grid-cols-4 gap-4 mt-2'>
            { userWishlist?.map(product=>(
              <div key={product?.id} className='rounded border p-2 shadow'>
              <img width={'100%'} height={'200px'} src={product?.thumbnail} alt="no image" />
              <div className='text-center'>
                <h3 className='text-xl font-bold'>{product?.title}</h3>
                <div className='flex justify-evenly mt-3'>
                  <button onClick={()=>dispatch(removeItem(product?.id))} className='text-xl'><i class="fa-solid fa-heart-circle-xmark text-rose-700"></i></button>
                  <button onClick={()=>handleCart(product)} className='text-xl'><i class="fa-solid fa-cart-plus text-green-800"></i></button>

                </div>
              </div>
            </div>

            ))
              }
          </div>
        </>
        :
        <div className='flex justify-center items-center h-screen'>
          <img className='w-100 h-1/2' src="https://www.unboxindustry.com/assets/images/wishlistEmpty.png" alt="no image" />
          <h1 className='text-3xl text-red-600'>Whishlist Empty!!!!</h1>
        </div>
        }
      </div>
    </>
  )
}

export default Wishlist