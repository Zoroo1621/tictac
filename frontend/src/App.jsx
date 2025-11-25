import React,{useState} from 'react'
import './App.css'
import dai from './assets/dai.png'
import aman from './assets/aman.png'
const App = () => {
  const [tic, setTick] = useState(false)
  const [toea11, setToea11] = useState("s");
  const [toea12, setToea12] = useState("sd");
  const [toea13, setToea13] = useState("d");
  const [toea21, setToea21] = useState("sad");
  const [toea22, setToea22] = useState("asd");
  const [toea23, setToea23] = useState("sa");
  const [toea31, setToea31] = useState("dsa");
  const [toea32, setToea32] = useState("l");
  const [toea33, setToea33] = useState("as");
  // For Row
  if(toea11===toea12 && toea12===toea13){
    alert(`${toea11} won`)
    
  }
  else if(toea21===toea22 && toea22===toea23){
    alert(`${toea21} won`)
    
  }
  else if(toea31===toea32 && toea32===toea33){
    alert(`${toea31} won`)

  }
  // for column
  else if(toea11===toea21 && toea21===toea31){
    alert(`${toea11} won`)
  }
  else if(toea12===toea22 && toea22===toea32){
    alert(`${toea12} won`)
  }
  else if(toea13===toea23 && toea23===toea33){
    alert(`${toea13} won`)
  }
  // for diagonal
  else if(toea11===toea22 && toea22===toea33){
    alert(`${toea11} won`)
  }
  else if(toea31===toea22 && toea22===toea13){
    alert(`${toea31} won`)
  }
  const clicked = (e) => {
    let a = e.target
    tic==true?a.innerHTML=`<img src=${dai} alt="dai className="dai" id="dai" height="80px" width="80px">`:a.innerHTML=`<img src=${aman} alt="dai className="dai" id="aman" height="80px" width="80px">`
    setTick(tic==true?false:true)
    a.style.pointerEvents ="none"
    if(a.id =="a11"){
      setToea11(a.querySelector("img").id)
    }
    else if(a.id=="a12"){
      setToea12(a.querySelector("img").id)
    }
    else if(a.id=="a13"){
      setToea13(a.querySelector("img").id)
    }
    else if(a.id=="a21"){
      setToea21(a.querySelector("img").id)
    }
    else if(a.id=="a22"){
      setToea22(a.querySelector("img").id)
    }
    else if(a.id=="a23"){
      setToea23(a.querySelector("img").id)
    }
    else if(a.id=="a31"){
      setToea31(a.querySelector("img").id)
    }
    else if(a.id=="a32"){
      setToea32(a.querySelector("img").id)
    }
    else if(a.id=="a33"){
      setToea33(a.querySelector("img").id)
    }
 }  
 const handleReplay = () => {
   window.location.reload()
 }
 
  return (
    <>
    <div className='header'>Tic-Tac-Toe</div>
    <div className="container">
      <div className="box box1" onClick={clicked} id='a11'></div>
      <div className="box box2" onClick={clicked} id='a12'></div>
      <div className="box box3" onClick={clicked} id='a13'></div>
      <div className="box box4" onClick={clicked} id='a21'></div>
      <div className="box box5" onClick={clicked} id='a22'></div>
      <div className="box box6" onClick={clicked} id='a23'></div>
      <div className="box box7" onClick={clicked} id='a31'></div>
      <div className="box box8" onClick={clicked} id='a32'></div>
      <div className="box box9" onClick={clicked} id='a33'></div>
    </div>
    <div className="btn">
    <button onClick={handleReplay}>play again</button>
    </div>
    </>
  )
}

export default App