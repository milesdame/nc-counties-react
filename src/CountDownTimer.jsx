/* components/CountDown.jsx */

import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.css';

const CountdownTimer = ({handleChange, total, input, onGameOver}) => {
  const [eventDate, setEventDate] = useState("");
  const [countdownStarted, setCountdownStarted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [paused, setPaused] = useState(false)
  const [feedbackAlert, setFeedbackAlert] = useState("");

  useEffect(() => {
    if (countdownStarted && eventDate && !paused) {
      const countdownInterval = setInterval(() => {
        const currentTime = new Date().getTime();
        const eventTime = new Date(eventDate).getTime();
        let remainingTime = eventTime - currentTime;

        if (remainingTime <= 0) {
          remainingTime = 0;
          onGameOver();
          clearInterval(countdownInterval);
          //alert("Countdown complete!");
        }

        if(!paused) {
          setTimeRemaining(remainingTime);
        }
        
      }, 1000);

      return () => clearInterval(countdownInterval);
    }
  }, [countdownStarted, eventDate, paused, timeRemaining]);

  const handleSetCountdown = () => {
    //localStorage.setItem("eventDate", Date.now() + 480000);
    //setEventDate(Date.now() + 480000);

    localStorage.setItem("eventDate", Date.now() + 2000);
    setEventDate(Date.now() + 2000);
    setCountdownStarted(true);
  };

  const handlePauseCountdown = () => {
    setPaused(true);
  };
  const handleResumeCountdown = () => {
    setEventDate(Date.now() + timeRemaining);
    setPaused(false);
  };

  const handleResetCountdown = () => {
    setCountdownStarted(false);
    setEventDate("");
    setTimeRemaining(0);
    localStorage.removeItem("eventDate");
  };

  const formatDate = (date) => {
    const options = { month: "long", day: "numeric", year: "numeric" };
    return new Date(date).toLocaleDateString("en-US", options);
  };

  const formatTime = (time) => {
    const seconds = Math.floor((time / 1000) % 60);
    const minutes = Math.floor((time / (1000 * 60)) % 60);

    return (
      <div className="countdown-display">
        <div className="row gx-5" >
          <div className="col" style={{display: "flex", justifyContent: "center", gap: "5px"}} >
           <button type="button" className="btn btn-success" style={{display: paused ? "inline-flex" : "none", alignItems: "center", gap: "4px"}} onClick={handleResumeCountdown}>
              Resume
            </button>
            <button type="button" className="btn btn-warning" style={{display: paused ? "none" : "inline-flex", alignItems: "center", gap: "4px"}} onClick={handlePauseCountdown}>
              <i class="fa-solid fa-pause"></i>
               Pause
              </button>
            <input type="text" style={{width: "30vw"}} id="textInput" placeholder="enter county name" value={input} onChange={handleChange}></input>
            <button type="button" className="btn btn-danger" onClick={handleResetCountdown}>Give Up</button>
          </div>
        </div>
        <div className="countdown-value row justify-content-md-center">
          <div className="col col-lg-4">
            <span>Time Remaining: </span>
            {minutes.toString().padStart(2, "0")}<span>:</span> 
            {seconds.toString().padStart(2, "0")}<span></span>
          </div>
          <div className="col col-lg-2">
            <span>{total}/100</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="countdown-timer-container">
      <h2 className="countdown-name">
         NC Counties Quiz
      </h2>
      <p className="countdown-date">
        {feedbackAlert}
      </p>

      {!countdownStarted ? (
          <div>
          <button type="button" className="btn btn-primary" style={{width: "40vw"}} onClick={handleSetCountdown}>Start Game</button>
          <div>Get all 100 in less than 8 minutes!</div>
          </div>
      ) : (
        <>
          {formatTime(timeRemaining)}
        </>
      )}
    </div>
  );
};

export default CountdownTimer;