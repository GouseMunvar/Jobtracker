import React, { useState,} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {ShowMsg} from "../Redux/apiSlice"
import "./Toast.css"

interface ToastProps {
  message: string
  Show: boolean
}

const Toast = (props: ToastProps) => {

 
  const dispatch=useDispatch()
  const showMsg=useSelector((state:any) => state.api.showMsg)
  console.log(showMsg)

 
  return (
    <div
      className={`toast ${showMsg ? 'show' : ''} align-items-center`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div className="d-flex">
        <div className="toast-body">
          {props.message}
        </div>

        <button
          type="button"
          className="btn-close me-2 m-auto"
          aria-label="Close"
          onClick={() => dispatch(ShowMsg(false))}
        ></button>
      </div>
    </div>
  )
}

export default Toast