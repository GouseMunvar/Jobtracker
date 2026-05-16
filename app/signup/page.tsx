"use client";
import styles from "./singnup.module.css";
import { FaBriefcase } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState } from "react";
import Toast from "../components/Toast";

const Page = () => {
  const [details, setDetails] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
  });
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setDetails((prevState) => {
      return { ...prevState, [e.target.name]: e.target.value };
    });
    console.log(details);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const check: boolean = Object.values({ ...details }).every(
      (val) => val.length > 0
    );
    if (!check) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    const Name = details.firstName + details.lastName;

    try {
      const res = await axios.post("http://localhost:3000/api/signup", {
        name: Name,
        email: details.email,
        password: details.password,
      });
      const data = await res.data;
      router.push("/signin")
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <div className={styles.Signup}>
      {error && <Toast message={error}/>}
      <div className={styles.firstcontent}>
        <div className={styles.icon}>
          <div className={styles.logo}>
            <FaBriefcase />{" "}
          </div>
          <p id={styles.title}>Job Tracker</p>
        </div>
        <div className={styles.switchButton}>
          <button
            onClick={() => router.push("/signin")}
            className={styles.smallButton}
          >
            Signin
          </button>
          <button className={styles.smallButton}>Create account</button>
        </div>
        <div className={styles.Text}>
          <div className={styles.innerText}>
            <span></span>
            <p>Track every application with status updates</p>
          </div>
          <div className={styles.innerText}>
            <span></span>
            <p>Direct links to job listings you applied to</p>
          </div>
          <div className={styles.innerText}>
            <span></span>
            <p>Filter by interview, offer, screening & more</p>
          </div>
        </div>
      </div>

      <div className={styles.secondcontent}>
        <p>Create Your Account</p>
        <p>Start tracking your job search today</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.firstNameAndLastName}>
            <div id="firstName" className="Name">
              <label className={styles.label} htmlFor="">
                First name
              </label>
              <div className="input-group mb-1 w-80">
                <input
                  type="text"
                  className="form-control"
                  value={details.firstName}
                  name="firstName"
                  placeholder="First name"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div id="lastName" className="Name">
              <label className={styles.label} htmlFor="">
                Last name
              </label>
              <div className="input-group mb-1">
                <input
                  type="text"
                  className="form-control"
                  value={details.lastName}
                  name="lastName"
                  placeholder="Last name"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className={styles.Input}>
            <div id="Email address" className="Name">
              <label className={styles.label} htmlFor="">
                Email address
              </label>
              <div className="input-group mb-1">
                <input
                  type="text"
                  className="form-control"
                  value={details.email}
                  name="email"
                  placeholder="Email address"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className={styles.Input}>
            <div id="Password" className="Name">
              <label className={styles.label} htmlFor="">
                Password
              </label>
              <div className="input-group mb-1">
                <input
                  type="password"
                  className="form-control"
                  value={details.password}
                  name="password"
                  placeholder="Password"
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <button type="submit" className={styles.createAccount}>
            Create Account
          </button>
        </form>
      </div>

      <div className={styles.thirdcontent}>
        <p>Already have an account?</p>
        <button
          onClick={() => router.push("/signin")}
          className={styles.singin}
        >
          Sign in
        </button>
      </div>
    </div>
  );
};

export default Page;
