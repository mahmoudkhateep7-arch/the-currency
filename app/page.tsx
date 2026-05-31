"use client"

import { AnimatePresence, motion } from 'motion/react'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import HelperFunction from './LogoC'
const headerText = "Currency conventer"

export const currencies = [
  { code: "AUD" },
  { code: "CAD" },
  { code: "EUR" },
  { code: "GBP" },
  { code: "INR" },
  { code: "JPY" },
  { code: "USD" }
];

export default function Input() {
  const [firstCurency, setFistCurreency] = useState(currencies[currencies.length - 1].code)
  const [secondCurency, setSecondCurreency] = useState(currencies[5].code)
  const [showCurrences, setShowCurences] = useState(-3)
  const [fisrsinputValue, setfirstInputValue] = useState(1)
  const [secondInputValue, setSecondInputValue] = useState(100)
  const handleshowCurrences = (n: number) => {
    setShowCurences(n)

  }
  useEffect(() => {
    const watchClicksFunction = () => {
      if (showCurrences != -3) {
        setShowCurences(-3)
      }


    }
    document.addEventListener('click', watchClicksFunction)
    return () => { document.removeEventListener('click', watchClicksFunction) }
  }, [showCurrences])
  const handelAction = () => {
    if (typeof comingData != 'number') {
      const sd = (fisrsinputValue) / comingData[firstCurency]
      const res = comingData[secondCurency] * sd
      console.log(sd, res)
      setSecondInputValue(res)
    }


  }
  useEffect(() => {
    handelAction()
  }, [fisrsinputValue, firstCurency, secondCurency])
  const handelChange = (e: React.ChangeEvent<HTMLInputElement>, n: number) => {
    if (n == 1) {
      if (e.target.value.slice(e.target.value.length - 1) == '.') {
        console.log(e.target.value)
        return
      }
      console.log(Number(e.target.value))
      setfirstInputValue(Number(e.target.value))

    }
  }
  const [comingData, setComingData] = useState<any>(3)
  useEffect(() => {
    const fngetData = async () => {
      try {
        const res = await fetch('https://v6.exchangerate-api.com/v6/7c2f5f5d5408169af0054fd6/latest/USD')
        if (res.ok) {
          const dataa = await res.json()
          const a = (dataa.conversion_rates)
          console.log(a, typeof a)
          setComingData(dataa.conversion_rates)
          // 1 usd equals 50 egb
          setLaoding(false)

          return
        }
        throw new Error('hello dude')

      } catch (error) {
        alert('some went wrong')
      }
    }
    fngetData()
  }, [])
  useEffect(() => {
    if (comingData == 3) { return }
    const srt = currencies[5].code
    setSecondInputValue(comingData[srt])

  }, [comingData])
  const [loading, setLaoding] = useState(true)
  if (loading) { return }
  return (
    <section className={`    `}>
      <div


        className={`absolute  top-1/2 font-serif -translate-y-1/2 left-1/2 -translate-x-1/2 bg-sky-600
      
      min-h-20 max-w-120 max-[440px]:w-80 w-120 max-[500px]:w-100 overflow-hidden py-4 px-3
      `}>
        <h3 className={`text-3xl text-center tracking-wide font-bold`}>{headerText}</h3>

        <div className={`grid pt-7 grid-rows-2 gap-10`}>
          {[1, 2].map((n) => {
            return (
              <div className={`flex font-sans justify-between`} key={n}>
                <div
                  onClick={() => { handleshowCurrences(n) }}
                  className={`bg-sky-700 px-2 relative  cursor-pointer flex items-center`}>
                  <AnimatePresence>
                    {showCurrences == n && <HelperFunction
                      setSecondCurreency={setSecondCurreency}

                      showCurrences={showCurrences}
                      setFistCurreency={setFistCurreency} />}

                  </AnimatePresence>
                  <span>{n == 1 ? firstCurency : secondCurency}</span>
                  <svg className={``} width="30px" height="30px" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="48" height="48" fill="white" fillOpacity="0.01" />
                    <path d="M37 18L25 30L13 18" stroke="#fff" strokeWidth="4"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <div className={`flex-1 `}>
                  <form action={handelAction} className={`w-full`}>
                    <input dir={'rtl'} type="text"
                      value={n == 1 ?
                        fisrsinputValue : secondInputValue}
                      onChange={(e) => { handelChange(e, n) }}
                      autoFocus={n == 1 ? true : false}
                      placeholder={n == 1 ? 'enter a number and hit Enter' : ''}
                      disabled={n == 2} className={`bg-black h-15 placeholder:relative placeholder:right-4 placeholder:capitalize  outline-0 px-3  w-full text-white`} />

                  </form>
                </div>
              </div>
            )
          })}




        </div>

        <div className={` h-3`}> </div>
        <div className={`bg-black text-center text-2xl py-4 font-sans`}>
          {fisrsinputValue} {firstCurency} = {secondInputValue} {secondCurency}
        </div>


      </div>





    </section>
  )
}
