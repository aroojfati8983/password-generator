import {useState,useRef,useCallback,useEffect} from 'react'
import "./App.css"

function App() {
  const[pass,setPass]=useState("");
  const[length,setLength]=useState(10);
  const[num,setNum]=useState(false);
  const[symbol,setSymbol]=useState(false);
  const[lowercase,setLowercase]=useState(false);
  const[uppercase,setUppercase]=useState(false);

  const passRef=useRef(null)
  const PasswordGenerator=useCallback(()=>{


  const numChars="0124566789"
  const symbolChars="!@#$%^&*(){}[]?|<>"
  const lowercaseChars="abcdefghijklmnopqrstuvwxyz"
  const uppercaseChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  let chars="";
  let newPassword="";
  if(num) chars += numChars;
  if(symbol) chars+= symbolChars;
  if(uppercase) chars+=uppercaseChars;
  if(lowercase) chars+=lowercaseChars;
  if(chars===""){
  chars=numChars+lowercaseChars+uppercaseChars+symbolChars;
  }
  for(let i=0;i < length; i++){
  const char=Math.floor(Math.random()*chars.length)
  newPassword+=chars.charAt(char)
  }
  setPass(newPassword)
  console.log(newPassword);
    },[num,length,lowercase,uppercase,setPass]);
    const copyPasswordToClipboard=useCallback(()=>{
    passRef.current?.select();
    passRef.current?.setSelectionRange(0,99);
    window.navigator.clipboard.writeText(pass)
    },[pass])
    useEffect(()=>{
      PasswordGenerator();
    },[PasswordGenerator])
  return (
    <div className='container' >
    <div className='Pass'><h1 className='Heading'>Password Generator</h1>
    <div className="password-part">
    <label htmlFor='password' className='Name'>Password:</label>
    <input type="text"id="password" className='input' value={pass}ref={passRef}onChange={(e)=>{setPass(e.target.value)}} placeholder='enter value'readOnly />
    <button className='button copy-btn' onClick={copyPasswordToClipboard}>Copy</button>
    </div>
    
 

        <div className='length-part'>
           <label htmlFor='length'className='name'>Length:{length}</label>
    <input      className='length'type="range" value={length}onChange={(e)=>{setLength(Number(e.target.value))}} max={100} min={5}/>
       
        </div>
    
      <div className='checkbox-part'>
         <div className='checkbox'>
    <input  className="box"type='checkbox' id="Uppercase" checked={uppercase} onChange={(e)=>{setUppercase(e.target.checked)}}/>
     <label htmlFor='Uppercase' className='number'>Uppercase</label>
       </div>
     <div className='checkbox'>
    <input  className="box"type='checkbox'id="lowercase" checked={lowercase} onChange={(e)=>{setLowercase(e.target.checked)}}/> 
       <label htmlFor='lowercase' className='number'>Lowercase </label>
       </div>
       <div className='checkbox'>
    <input  className="box"type='checkbox'id="num" checked={num} onChange={(e)=>{setNum(e.target.checked)}}/>
     <label htmlFor='num' className='number'>Number</label>
     </div>
       <div className='checkbox'>
    
    <input className="box" type='checkbox'id="symbol" checked={symbol} onChange={(e)=>{setSymbol(e.target.checked)}}/>
     <label htmlFor='symbol' className='number'>Symbol</label>
     </div>
    </div> 
   
   <button className='button generate-btn' onClick={PasswordGenerator}>password Generator</button>
   
    </div>
    </div>
  )
}

export default App
