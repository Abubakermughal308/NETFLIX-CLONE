import { useEffect, useState } from "react"

const useOnlinestatus = ()=>{
    const [onlineStatus , setOnlineStatus] = useState(true)
  useEffect(()=>{
    checkStatus()
  },[])
     const checkStatus = ()=>{
             window.addEventListener("offline" , ()=>{
       return setOnlineStatus(false)
})
     window.addEventListener("online" , ()=>{
        return setOnlineStatus(true)
})
     }
return onlineStatus;
}
export default useOnlinestatus;