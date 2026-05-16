"use client"
import { SessionProvider } from "next-auth/react"




const Sessionprovider = ({children}:{children:React.ReactNode

}) => {
  return (
    <SessionProvider >
        {children}

    </SessionProvider>
  )
}

export default Sessionprovider
