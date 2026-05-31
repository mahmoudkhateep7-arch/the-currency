

import { Poppins, Raleway, Roboto } from 'next/font/google'


import { Metadata } from 'next'
import './style.css'
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-poppins'
})
const raleway = Raleway({
  subsets: ['latin'],
  weight: ['400', '700', '500', '900'],
  variable: '--font-raleway'
})
const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-roboto'
})
export const metadata: Metadata = {
  title: 'hello'
}

export default function ({ children }: React.PropsWithChildren) {


  return (
    <html
      className=
      {`${poppins.variable}
      ${raleway.variable}   
      ${roboto.variable}`}>

      <body
        className={`min-h-screen
        
        bg-[#101010]
        
        text-white
        `}>
        {children}
      </body>
    </html>
  )
}