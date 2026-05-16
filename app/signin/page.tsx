'use client'

import styles from './signin.module.css'
import { FaBriefcase } from 'react-icons/fa6'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { signIn } from "next-auth/react";
import Toast from "../components/Toast"
import { useDispatch, useSelector } from 'react-redux'
import { ShowMsg } from "../Redux/apiSlice"

const Page = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const router = useRouter()
    const dispatch = useDispatch()

    const showMsg = useSelector((state: any) => state.api.showMsg)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!email || !password) {
            setError("All fields are required")
            dispatch(ShowMsg(true))
            return
        }

        try {

            const result = await signIn("credentials", {
                username: email,
                password,
                redirect: false,
            });

            console.log("SIGNIN RESULT:", result);

            if (result?.error) {
                setError("Invalid email or password")
                dispatch(ShowMsg(true))
                return
            }

            router.push("/")

        } catch (err: any) {
            setError(err.message)
            dispatch(ShowMsg(true))
        }
    }

    return (
        <div className={styles.Signup}>

            {error && <Toast message={error} Show={showMsg} />}

            <div className={styles.firstcontent}>

                <div className={styles.icon}>
                    <div className={styles.logo}>
                        <FaBriefcase />
                    </div>
                    <p className={styles.title}>Job Tracker</p>
                </div>

                <div className={styles.switchButton}>
                    <button className={styles.smallButton}>Signin</button>
                    <button
                        onClick={() => router.push('/signup')}
                        className={styles.smallButton}
                    >
                        Create account
                    </button>
                </div>

            </div>

            <div className={styles.secondcontent}>

                <p>Welcome back!</p>
                <p>Sign in to continue tracking your job search</p>

                <form className={styles.form} onSubmit={handleSubmit}>

                    <div className={styles.Input}>
                        <label className={styles.label}>Email address</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                        />
                    </div>

                    <div className={styles.Input}>
                        <label className={styles.label}>Password</label>

                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />

                        <p className={styles.forgotPassword}>
                            <Link href="/forgotpassword">
                                Forgot your password?
                            </Link>
                        </p>
                    </div>

                    <button className={styles.createAccount} type="submit">
                        Sign In
                    </button>

                </form>
            </div>

            <div className={styles.thirdcontent}>
                <p>Don't have an account?</p>

                <button
                    className={styles.signin}
                    onClick={() => router.push('/signup')}
                >
                    Sign up
                </button>
            </div>

        </div>
    )
}

export default Page