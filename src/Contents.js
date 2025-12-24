import React, { useState } from 'react'
import './index.css';

function Contents() {

    let listItems = [
        {src:'./1st.mp4' ,des:'Chirutha Movie | Ram Charan | Neha Sharma | Prakesh Raj',views:'2M',likes:'200K'},
        {src:'./2nd.mp4' ,des:'Krishnarjuna Yudham | Nani | Rukshar Dhillon | Anupama Parameswaran',views:'1M',likes:'500K'},
        {src:'./3rd.mp4' ,des:'Malli Malli Idi Rani Roju | 	Sharwanand | Nithya Menen | Pavitra Lokesh',views:'3M',likes:'150K'},
        {src:'./2nd.mp4' ,des:'Krishnarjuna Yudham | Nani | Rukshar Dhillon | Anupama Parameswaran',views:'1M',likes:'500K'},
        {src:'./1st.mp4' ,des:'Chirutha Movie | Ram Charan | Neha Sharma | Prakesh Raj',views:'2M',likes:'200K'},
        {src:'./3rd.mp4' ,des:'Malli Malli Idi Rani Roju | 	Sharwanand | Nithya Menen | Pavitra Lokesh',views:'3M',likes:'150K'},
        {src:'./1st.mp4' ,des:'Chirutha Movie | Ram Charan | Neha Sharma | Prakesh Raj',views:'2M',likes:'200K'},
        {src:'./2nd.mp4' ,des:'Krishnarjuna Yudham | Nani | Rukshar Dhillon | Anupama Parameswaran',views:'1M',likes:'500K'},
        {src:'./1st.mp4' ,des:'Chirutha Movie | Ram Charan | Neha Sharma | Prakesh Raj',views:'2M',likes:'200K'},
        {src:'./3rd.mp4' ,des:'Malli Malli Idi Rani Roju | 	Sharwanand | Nithya Menen | Pavitra Lokesh',views:'3M',likes:'150K'},
        {src:'./2nd.mp4' ,des:'Krishnarjuna Yudham | Nani | Rukshar Dhillon | Anupama Parameswaran',views:'1M',likes:'500K'},
        {src:'./3rd.mp4' ,des:'Malli Malli Idi Rani Roju | 	Sharwanand | Nithya Menen | Pavitra Lokesh',views:'3M',likes:'150K'}        
    ]   
  return (
    <>
      <div className='div-vid'>
        {listItems.map((item, index) => (
          <div key={index} className='vid-div' >
            <video src={item.src} width="420" height="200" className='cus' controls  />
            <p>{item.des}</p>
            <p>Views: {item.views} | Likes: {item.likes}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Contents
