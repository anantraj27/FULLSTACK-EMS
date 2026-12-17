import React from 'react'

const Loading = () => {
  return (
    <div className='flex items-center justify-center p-4'>
    
    <div className='animate-spin rounded-full h-8 w-8  absolute m-auto top-1/2 left-1/2 -translate-x-1/2  -translate-y-1/2 border-b-2 border-blue-500'/>
    </div>
  )
}

export default Loading