import React from 'react'
import PropTypes from 'prop-types'
function Blurblob({position,size}) {
    const {top,left}=position
    const{width,height}=size
  return (
    <div className='absolute'
    style={{
      top:top,
      left: left,
      height:height,
      width:width,
      transform: 'translate(-50%,-50%)',
    }}>
        <div className='w-full h-full bg-sky-400 rounded-full opacity-20 blur-3xl animate-blob'></div>
    </div>
  )
}
//define proptypes
Blurblob.PropTypes={
    position: PropTypes.shape({
        top: PropTypes.string,
        left: PropTypes.string
    }),
    size: PropTypes.shape({
        width: PropTypes.string,
        height: PropTypes.string,
    })
}

export default Blurblob