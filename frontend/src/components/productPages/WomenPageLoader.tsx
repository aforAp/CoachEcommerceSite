import { Skeleton } from '../ui/skeleton'
import {useAppContext} from "../context/Context";
const WomenPageLoader = () => {
    const {width} = useAppContext();
  return (
    <div className='flex flex-col'>
    <div className="flex flex-row gap-5">
      <Skeleton className='w-90 h-10 mt-5 rounded-2xl ml-5' />
      <Skeleton className='w-30 h-5 mt-7' />
    </div>
      
      <div className='mt-10' />
      <div className='flex flex-row ml-5 gap-5'>
      <Skeleton className='w-30 h-12 rounded-3xl' />
      <Skeleton className='w-30 h-12 rounded-3xl' />
      {width > 500 && <Skeleton className='w-30 h-12 rounded-3xl' />}
      {width > 500 && <Skeleton className='w-30 h-12 rounded-3xl' />}
     {width > 500 && <Skeleton className='w-30 h-12 rounded-3xl' />}
      {width > 500 && <Skeleton className='w-30 h-12 rounded-3xl' />}
      <Skeleton className='w-30 h-8 md:ml-70 sm:ml-30 mt-5 rounded-3xl' />
          </div>
    <div className='mt-10' />
    <div className='flex basis-1/4 gap-4 mx-10'>
    <div className='flex flex-col gap-2'>
      <Skeleton className='w-70 h-80' />
      <Skeleton className='w-70 h-4' />
      <Skeleton className='w-70 h-4' />
    </div>
      <div className='flex flex-col gap-2'>
      <Skeleton className='w-70 h-80' />
      <Skeleton className='w-70 h-4' />
      <Skeleton className='w-70 h-4' />
    </div>
      {width > 500 && <div className='flex flex-col gap-2'>
      <Skeleton className='w-70 h-80' />
      <Skeleton className='w-70 h-4' />
      <Skeleton className='w-70 h-4' />
    </div>}
      {width > 500 && <div className='flex flex-col gap-2'>
      <Skeleton className='w-70 h-80' />
      <Skeleton className='w-70 h-4' />
      <Skeleton className='w-70 h-4' />
    </div>}
    </div>
    </div>
  )
}

export default WomenPageLoader
