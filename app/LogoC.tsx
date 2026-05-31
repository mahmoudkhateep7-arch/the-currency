import { AnimatePresence, motion } from 'motion/react'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { currencies } from './page'
export default function HelperFunction({ showCurrences, setSecondCurreency, setFistCurreency }:
  { showCurrences: number, setFistCurreency: Dispatch<SetStateAction<string>>, setSecondCurreency: Dispatch<SetStateAction<string>> }) {
  const handleClick = (str: string) => {
    if (showCurrences == 1) {
      setFistCurreency(str)
    }
    if (showCurrences == 2) {
      setSecondCurreency(str)
    }
  }
  return (
    <motion.div
      key={'box'}
      exit={{ scale: 0, opacity: 0, transition: { duration: .9 } }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1, transition: { duration: 1 } }}
      className={`flex absolute z-100 top-0 left-0 w-50 origin-top-left  flex-col bg-amber-800 p-2 gap-3 `}>
      {currencies.map((conObject, idx) => {

        return (
          <div onClick={() => { handleClick(conObject.code) }} key={idx} className={`flex justify-center  gap-0.5 px-2 py-1 bg-amber-600  text-2xl`}>
            <div>{idx + 1}</div>
            <div>{conObject.code}</div>
          </div>
        )
      })}
      <div className={`h-10`}></div>
    </motion.div>
  )
}