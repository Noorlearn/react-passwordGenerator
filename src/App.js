import logo from "./logo.svg";
import "./App.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';

function App() {
  let [uppercase, setUppercase] = useState(false);
  let [lowercase, setLowercase] = useState(false);
  let [numbers, setNumbers] = useState(false);
  let [symbols, setSymbols] = useState(false);
  let [password, setPassword] = useState("");
  let [length, setLength] = useState(10);

  let createPassword = (event) => {
    let charSet = "";
    let finalPassword = "";
    if (uppercase || lowercase || numbers || symbols) {
      if (uppercase) 
        {
          charSet += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        }
        if (lowercase) {
          charSet += "abcdefghijklmnopqrstuvwxyz";
        }
        if (numbers) {
          charSet += "0123456789";
        }
        if (symbols) {
          charSet += "!@#$%^&*()_+";
        }
        for (let i = 0; i < length; i++) {
          let randomIndex = Math.floor(Math.random() * charSet.length);
          finalPassword+= charSet.charAt(randomIndex);
          
        }
        console.log(length);
          console.log(finalPassword);
        setPassword(finalPassword);
      
    }else{
      toast.error("Please select at least one option");
      // alert("Please select at least one option");
    }
    event.preventDefault();
  };

  let copyPass=() => {
    navigator.clipboard.writeText(password);
    toast.success("Password copied to clipboard");
  }
  return (
    <>
    <ToastContainer />
      <div className="container">
        <Form className="form">
           <Form.Group className="mb-3" >
            <Form.Label>Password</Form.Label>
            <div className="copy">
            <Form.Control
              type="text" value={password}
              readOnly
              
              placeholder="Your Password"
              name="finalPassword"

            />
            <Button variant="primary" onClick={copyPass}>Copy</Button>
            </div>
          </Form.Group>
          <Form.Group className="mb-3 " >
            <Form.Label>Password Length</Form.Label>
            <Form.Control
              type="number"
              max={20}
              min={10}
              value={length}
              onChange={(event) => setLength(event.target.value)}
              placeholder="Enter Length"
              name="pass-length"
            />
          </Form.Group>

          <Form.Group className="mb-3 checkbox" >
            <Form.Label>Include Upper Case Letters</Form.Label>
            <Form.Check
              type="checkbox"
              name="uppercase"
              checked={uppercase}
              onChange={() => setUppercase(!uppercase)}
            />
          </Form.Group>
          <Form.Group className="mb-3 checkbox">
            <Form.Label>Include Lower Case letters</Form.Label>
            <Form.Check
              type="checkbox"
              name="lowercase"
              checked={lowercase}
              onChange={() => setLowercase(!lowercase)}
            />
          </Form.Group>

          <Form.Group className="mb-3 checkbox">
            <Form.Label>Include Numbers</Form.Label>
            <Form.Check
              type="checkbox"
              name="numbers"
              checked={numbers}
              onChange={() => setNumbers(!numbers)}
            />
          </Form.Group>

          <Form.Group className="mb-3 checkbox ">
            <Form.Label>Include Symbols</Form.Label>
            <Form.Check
              type="checkbox"
              name="symbols"
              checked={symbols}
              onChange={() => setSymbols(!symbols)}
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="generate"
            onClick={createPassword}
          >
            Generate Password
          </Button>
        </Form>
      </div>
    </>
  );
}

export default App;
