import React from 'react'
import Image from 'next/image'
import coffee2 from './images/coffee2.jpg'
import coffee3 from './images/coffee3.jpg'

export default function Home() {
  return (
    <div>
      <h1 className=' text-4xl font-bold text-amber-800 text-center mt-5'>
        SAU-Coffee Cafe</h1>
      <h3 className=' text-2xl font-bold text-amber-800 text-center mt-2'
      >ยินดีต้อนรับสู่ร้านกาแฟ</h3>
      <hr className='my-5 mx-5 text-center' />
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente maiores enim suscipit laborum, incidunt molestias. Quisquam, voluptatibus? Nesciunt saepe numquam ea similique iure non, voluptatibus, eum officia quaerat autem esse.</p>

      <hr className='my-5 mx-5 text-center' />
      <div className="flex justify-center items-center gap-6 my-5">
        <Image
          src={coffee2}
          alt="Coffee Beans in Hand"
          width={200}
          height={200}
        />
      </div>
      <div className="flex justify-center items-center gap-6 my-5">
        <Image
          src="/coffee1.jpg"
          alt="Coffee Image"
          width={200}
          height={100}
        />
        
        <Image
          src={coffee3}
          alt="Woman with Coffee Cup"
          width={200}
          height={100}
        />
      </div>
      <div>

      </div>
    </div>
  )
}
