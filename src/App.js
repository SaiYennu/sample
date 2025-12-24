import Sidebar from './Sidebar';
import './App.css';
import './index.css';
import { useState } from 'react';
import Contents from './Contents';


function App() {
const [content,newCont] = useState(" ");
function btnCall()
{
  console.log(content)
  newCont(<Sidebar/>)
  console.log(content)
}

let barsize = {
  width:'40px',
  height:'30px',
  margin:'10px 0px',
  padding:'0px 5px'
}

  return (
    <>
      <nav className="navbar sticky-sm-top" style={{backgroundColor:'black'}}>
        <div className="container-fluid" style={{backgroundColor:'black'}}>
          <div>
            <img src='/menu.png' style={{width:'30px' , height:'30px',marginRight:'20px'}} onClick={btnCall}></img>
            <a className="navbar-brand text-danger">YouTube</a>
          </div>
          <form className="d-flex" role="search">
            <input className="form-control  bg-black text-white border-dark-subtle " type="search" placeholder="Search" aria-label="Search" />
            <button className="btn border-dark-subtle" type="submit"><img src='/search.png' style={{width:'25px' , height:'25px'}}></img></button>
          </form>
          <div>
            <img src='/create.png' style={{width:'30px' , height:'30px',marginRight:'20px'}}/>
            <img src='/not.png' style={{width:'30px' , height:'30px',marginRight:'20px'}}/>
            <img src='/in.png' style={{width:'30px' , height:'30px',marginRight:'20px'}}/>
          </div>
        </div>
      </nav>
      {content}
      <div className='main '>
        <div className='dots'>
          <p style={barsize}><a className='text-decoration-none' href='#'><img src='/home.png' style={barsize}/></a></p>
          <p style={barsize}><a className='text-decoration-none' href='#'><img src='/shorts.png' style={barsize}/></a></p>
          <p style={barsize}><a className='text-decoration-none' href='#'><img src='/sub.png' style={barsize}/></a></p>
          <p style={barsize}><a className='text-decoration-none' href='#'><img src='/you.png' style={barsize}/></a></p>
          <p style={barsize}><a className='text-decoration-none' href='#'><img src='/down.png' style={barsize}/></a></p>
        </div>
        
        <div className='videos'>
          <Contents/>
        </div>
      </div>
      
    </>
  );
}

export default App;
