import React, { useEffect, useState } from 'react'

export const Timer = () => {

    const [second,setSecond]=useState<number>(0)
    const [minute,setMinute]=useState<number>(0)
    const [hours,setHourse]=useState<number>(0)

    const [start,setstart]=useState(false)
  

   useEffect(()=>{

    if(!start) return

    const clearTimer=setInterval(()=>{

       

        if(second >=1){
            setSecond((pre)=>pre-1)
            
        }else if(minute==0){
            setHourse((mu)=>{
                if(mu >=1){
                    setMinute(60)
                    return mu-1
                }else{
                    return 0
                }
            })
            

        }
        else if(second==0){

            setMinute((mu)=>{
                if(mu >=1){
                    setSecond(60)
                    return mu-1
                }else{
                    return 0
                }
            })
        }

        if(second==0 && hours==0 && minute==0){
            setstart(false)
            clearInterval(clearTimer)
        }
    },1000)


    return ()=>clearInterval(clearTimer)


   },[start,second,minute,hours])
  const startTimerHandle=()=>{

      if(second==0 && hours==0 && minute==0){
        return alert("add time")
      }
   

    setstart(true)
  }
  
  const resetHandler=()=>{
    setstart(false)
    setSecond(0)
    setHourse(0)
    setMinute(0)
  }

  const addTimerHandler=(value:number,type:"hours"|"minute"|"second")=>{

      if(type=='hours'){

        setHourse(value)

      }else if(type=='minute'){

          const muniteValue=value / 60

        if(muniteValue > 1){
            setHourse(Math.floor(value/60))
            setMinute( value % 60)
        }else{
             setMinute(value)

        }
       
      }else if(type=='second'){

         const seconds=value / 60

        if(seconds > 1){
            
            setMinute(Math.floor(value/60))
             setSecond(value % 60)
        }else{
            
               setSecond(value)
        }
       
      }

  }
   
  return (
    <div>
 
         <div className='timer-conatainer'>
            <div className='row'>
                <span>House</span>
                <input 
                 type="number" 
                    maxLength={2}
                   
                    placeholder='00'
                 value={start && hours <=9 ? `0${hours}` : hours||''}  
                 onChange={(e)=>addTimerHandler(Math.max(0,+e.target.value),'hours')}/>

            </div>
            
            <div className='row'>
                <span>Minute </span>
               <input 
                type="number" 
                   maxLength={2} 
                     placeholder='00'
                   value={start && minute <=9 ? `0${minute}` : minute||''}
                 onChange={(e)=>addTimerHandler(Math.max(0,+e.target.value),'minute')}
                 />

            </div>
           
            <div className='row'>
                <span>Second</span>
               <input 
               maxLength={2}
                type="number" 
                value={start && second <=9 ? `0${second}` : second||''}
                  placeholder='00'
                onChange={(e)=>addTimerHandler(Math.max(0,+e.target.value),'second')}
                 />

            </div>
            
            
        </div>
        <p>house{Math.floor(120 /60)}</p>
        <p>remainMinutes{70 % 60}</p>
        <p>second{Math.floor((10) * 60)}</p>
        <div className='btn-conatiner'>
            <button id='start' onClick={startTimerHandle}>Start</button>
            <button id='pause' onClick={()=>setstart(false)}>Pause</button>
            <button id='rest' onClick={resetHandler}>Rest</button>
        </div>
    </div>
  )
}
