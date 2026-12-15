import React from 'react'
import { TestimonialSlider } from './TestimonialSlider'
import "./testimonials.scss"
import { getTestimonialsAction } from '@/app/api/testimonials/testimonials'
import { TestimonialList } from '@/app/states/testimonialSate'


export const Testimonials = async () => {
  const testimnoials: TestimonialList = await getTestimonialsAction();
  return (
    <div className="testimonial-container">
      <div className="testimonial-title">
        <h1 className="heading">Our Happy <span>Customers</span></h1>
      </div>
      <TestimonialSlider testimonials={testimnoials} />
    </div>
  )
}
