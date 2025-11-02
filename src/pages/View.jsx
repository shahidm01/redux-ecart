import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'

const View = () => {

  const dispatch = useDispatch()
  const userWishlist = useSelector(state=>state.wishlistReducer)
    const userCart = useSelector(state => state.cartReducer)


  const [product,setProduct] = useState({})
  const {id} = useParams()
  console.log(product);

  const handleWishlist =()=>{
    const existingProduct = userWishlist?.find(item=>item?.id == id)
    if(existingProduct){
      alert("Already exists...")
    }else{
      dispatch(addToWishlist(product))
      alert("Item Added to Wishlist...")
    }
  }

  const handleCart =()=>{
    dispatch(addToCart(product))
    const existingProduct = userCart?.find(item=>item?.id ==id)
      if(existingProduct){
        alert("Product Quantity Incremented...")
      }else{
        alert("Product Added to your Cart....")
      }
    }
  


    useEffect(()=>{
      if(sessionStorage.getItem("allProducts")){
        const allProducts = JSON.parse(sessionStorage.getItem("allProducts"))
              const product =allProducts.find(item=>item.id == id)
              setProduct(product)

      }
      
    },[])
    

  


  return (
    <>
  <Header/>
  <div className='flex flex-col mx-5'>
    <div className='grid grid-cols-2 items-center h-screen'>
      <div>
        <img width={'350px'} src={product?.thumbnail} alt="no image" />
        <div className='flex justify-between mt-5'>
          <button onClick={handleWishlist} className='bg-blue-600 rounded text-white p-2'>ADD TO WISHLIST</button>
          <button onClick={handleCart} className='bg-green-600 rounded text-white p-2'>ADD TO CART</button>
        </div>
        </div>
      <div className='ms-3'>
        <h3 className='font-bold'>PID: {product?.id}</h3>
        <h1 className='font-bold text-5xl '>{product?.title}</h1>
        <h4 className='font-bold text-red-600 text-2xl'>${product?.price}</h4>
        <h3 >Brand: {product?.brand}</h3>
        <h3 >Category:{product?.category}</h3>
        <p>
          <span className='font-bold'>Description:</span>{product?.description}
        </p>
        <h3 className='font-bold'>Client Reviews</h3>
        {
          product?.reviews?.length>0 ?
          product?.reviews?.map((item)=>(
            <div key={item.data} className='shadow border rounded p-2 mb-2'>
              <h5>
                <span className='font-bold'>{item?.reviewerName}</span> : <span>{item?.comment}</span>
              </h5>
              <p>Rating: {item?.rating} <i className='fa-solid fa-star text-yellow-400'></i></p>

            </div>
          ))
          :
          <div className='font-bold text-red-600'>No Reviews Yet</div>
        }
      </div>

    </div>

  </div>
    </>
  )
}

export default View