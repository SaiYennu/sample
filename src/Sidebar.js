import React from 'react'
import './index.css'
function Sidebar() {
var barsize = {
  width:'40px',
  height:'30px',
  margin:'10px 0px',
  padding:'0px 5px'
}
  return (
    <>
    <div className='main'>
      <div className='dots'>
          <p style={barsize}><a href='#'><img src='/home.png' style={barsize}/>Home</a></p>
          <p style={barsize}><a href='#'><img src='/shorts.png' style={barsize}/>Shorts</a></p>
          <p style={barsize}><a href='#'><img src='/sub.png' style={barsize}/>Subscriptions</a></p>
          <p style={barsize}><a href='#'><img src='/you.png' style={barsize}/>Account</a></p>
          <p style={barsize}><a href='#'><img src='/down.png' style={barsize}/>Download</a></p>
        </div>
        <div>

        </div>
      </div>
    </>
  )
}

export default Sidebar
