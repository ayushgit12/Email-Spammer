import { useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [email, setEmail] = useState("")


  const handleSubmit = async () => {

    const sendEmail = async () => {
      let dataSend = {
        email: email,
        subject: "XXXXXXXXXXXXXXXXXXXXXXXX",
        message: `this is a temporary mail sent to you by hey_ayushraj.... It will be sent every 10 secs... Happy irritating... XD`,
      };


      

      const res = await axios
        .post("http://localhost:8000/email", {
          headers: {
            "Content-Type": "application/json",
          },
          data: JSON.stringify(dataSend),
        })
        .then((res) => {
          console.log("Email sent successfully");
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    };

    setInterval(() => {
      
      sendEmail();
    }, 3000);

  }

  return (
    <>
      <h1>Enter Email</h1>
      <input value={email} onChange={(e)=>setEmail(e.target.value)} type="text" />
      <button style={{backgroundColor: "green"}} onClick={handleSubmit}>Submit</button>
    </>
  )
}

export default App
