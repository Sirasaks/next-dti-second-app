import { Itim } from 'next/font/google'
import React from 'react'

const itim = Itim({
  weight: ['400'],
    subsets: ['latin'],
})

export default function Page() {
  return (
  <div className={itim.className}>
        <h1 className= 'text-4xl font-bold text-amber-800 text-center mt-5'>
            About Page</h1>
        <h3 className='text-2xl font-bold text-amber-800 text-center mt-2'>
            เกี่ยวกับเรา</h3>
        <hr className='my-5 mx-5 text-center' />
        <p>ร้านกาแฟ DTI WOW WOW WOW เป็นร้านกาแฟออนไลน์ที่มุ่งมั่นในการให้บริการกาแฟคุณภาพสูง
            พร้อมการจัดส่งที่รวดเร็วและสะดวกสบาย เรามีเมนูหลากหลายให้เลือกสรร และเรายินดีที่จะส่งกาแฟถึงมือคุณทุกวันตลอด 24 ชั่วโมง</p>
    </div>
  )
}
