import React from 'react'
import './VGallery.css'
import CommonHeadingProps from '../CommonHeadingProps/CommonHeadingProps'
const VGallery = () => {
  return (
    <div className='p-3'>
      <CommonHeadingProps name="Video Gallery"/>
        <div className='flex vg'>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/4WjtQjPQGIs?si=lRGNfy7EzwJthKzN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/4WjtQjPQGIs?si=lRGNfy7EzwJthKzN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/4WjtQjPQGIs?si=lRGNfy7EzwJthKzN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        <div className='flex vg'>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/4WjtQjPQGIs?si=lRGNfy7EzwJthKzN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/4WjtQjPQGIs?si=lRGNfy7EzwJthKzN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/4WjtQjPQGIs?si=lRGNfy7EzwJthKzN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

    </div>
  )
}

export default VGallery
