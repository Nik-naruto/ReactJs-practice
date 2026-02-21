import React from 'react'

const card = (probs) => {
  return (
     <div className ="card">
              <img src={probs.img} alt="" />
                <h2>{probs.user}</h2>
                <p>Lorem, elit. Magnam enim fuga unde, excepturi aliquid velit! Aperiam, sequi saepe.</p>
                <button>view profile</button>
                
            </div>
  )
}

export default card