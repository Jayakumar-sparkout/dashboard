import React from 'react'
import { LoginForm } from '@/components/login'
const page = () => {
  return (
     <div className='flex justify-center items-center '>
      <div className="flex w-full max-w-sm flex-col gap-6">
        <LoginForm/>
      </div>
    </div>
  )
}

export default page