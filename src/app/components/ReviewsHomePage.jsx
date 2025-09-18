import { CircleChevronLeft, CircleChevronRight, Star } from 'lucide-react'
import React from 'react'

const ReviewsHomePage = () => {
  return (
    <div className='bg-gradient-to-b from-[#C0EAFF] to-white w-full  '>
        <div className='flex justify-between pt-4 border-r-[.2px]  border-l-[.2px]   py-2 border-[#333333] items-center flex-col'>   
            <div className='flex space-x-3'>
                <Star className='fill-blue-900' />
                <Star className='fill-blue-900' />
                <Star className='fill-blue-900' />
                <Star className='fill-blue-900' />
                <Star className='fill-blue-900' />
            </div>
            <div className='px-4 mt-4'>
                <div>
                    <h1 className='text-[#213D6B] font-bold'>Anil Kumar</h1>
                    <p className='text-xs text-[#666666]'>a month ago</p>
                </div>
                    <p className='text-[#666666]'>
                        "The warm welcome from the staff set the tone for an exceptional experience ,My room was comfortable and well-maintained ,Equipped with modern amenitites"
                    </p>
            </div>
           

            <div className='flex space-x-4 mt-2'>
            <CircleChevronLeft />
             <CircleChevronRight />
         
            </div>
        </div>
        <div className='px-2 mt-2'>
        <div class="z-10 relative h-full  border-2 border-white">
						<iframe
							src="https://maps.google.com/maps?q=Identitie+Enrichment+Pte+Ltd&t=&z=13&ie=UTF8&iwloc=&output=embed"
							class="left-0 top-0 h-full w-full  "
							frameborder="0"
							allowfullscreen></iframe>
		</div>
        </div>
    </div>
  )
}

export default ReviewsHomePage
