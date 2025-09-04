
// import Link from "next/link"

// export default function ForbiddenComponent() {
//   return (
//     // <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
//     <div className="flex flex-col items-center w-full py-12 text-center md:py-24">
//       <div className="mx-auto max-w-md text-center">
//         <div className="mx-auto h-12 w-12 text-primary" />
//         <h1 className="items-center text-center font-bold text-2xl">403 Forbidden Error </h1>
//         <h1 className=" text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Restricted Access</h1>
//         <p className="mt-2 mtb-2 text-muted-foreground">
//           This page is restricted to authenticated users only. Please log in to access this content.
//         </p>
//         <div className="">
//           <Link
//             href="/"
//             className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 gap-4 mr-3 mt-3"
//             prefetch={false}
//           >
//             Log In
//           </Link>
//           <Link
//                     href="/"
//                     className="inline-flex h-9 items-center rounded-md border border-gray-200 border-gray-200 bg-white px-4 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100 hover:text-gray-900 dark:border-gray-800 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-950 dark:hover:text-gray-50 dark:focus-visible:ring-gray-300 mt-3"
//                     prefetch={false}
//                   >
//                     Go back home
//                   </Link>
//         </div>
//       </div>
//     </div>
//   )
// }



'use client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

 function ForbiddenComponent() {

 const router = useRouter()
  return (
    <div className='h-svh'>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        <h1 className='text-[7rem] leading-tight font-bold'>403</h1>
        <span className='font-medium'>Access Forbidden</span>
        <p className='text-muted-foreground text-center'>
          You don't have necessary permission <br />
          to view this resource.
        </p>
        <div className='mt-6 flex gap-4'>
          <Button variant='outline' onClick={() => router.back()}>
            Go Back
          </Button>
          <Button onClick={() => router.push('/')}>Back to Home</Button>
        </div>
      </div>
    </div>
  )
}

export default ForbiddenComponent;