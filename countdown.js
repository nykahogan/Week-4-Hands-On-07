"use strict";
let timer = null;
let eventName = null;
let eventDate = null;
let messageLbl = null;


const getElement = selector => document.querySelector(selector);

// function funcName(param1, param2, paramn) {

// }

// funcName(24, "San Francisco", "8900 El Camino Ave")

const displayCountdown = () => {
    let today = new Date();

    let seconds = (eventDate.getTime() - today.getTime()) / 1000;

    let days = Math.ceil(seconds / 86400);

    let hours = Math.ceil(seconds / 3600);

    let minutes = Math.ceil(seconds / 60);

    let msg = `${days} day(s), ${hours} hours, ${minutes} minutes, ${Math.ceil(seconds)} seconds, until ${eventName}! (${today.toDateString()})`;

    messageLbl.textContent = msg;


}

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {
        
        clearInterval(timer);

        eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;  
        messageLbl = getElement("#message");  

        // make sure user entered event and date 
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // convert event date string to Date object and check for validity
        eventDate = new Date(eventDateString);
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // calculate days
        const today = new Date();
        const msFromToday = eventDate.getTime() - today.getTime();
        const msForOneDay = 24 * 60 * 60 * 1000; // hrs * mins * secs * milliseconds  
        const daysToDate = Math.ceil( msFromToday / msForOneDay ); 

        // create and display message 
        const displayDate = eventDate.toDateString();
        let msg = "";
        if (daysToDate == 0) {
          msg = `Hooray! Today is ${eventName}! (${displayDate})`;
        } else if (daysToDate > 0) {
          timer = setInterval(displayCountdown, 1000);
          msg = `${daysToDate} day(s) until ${eventName}! (${displayDate})`;
        } else if (daysToDate < 0) {
          msg = `${eventName} happened ${Math.abs(daysToDate)} 
                   day(s) ago. (${displayDate})`;
        }
        messageLbl.textContent = msg;
    });

    // set focus on first text box
    getElement("#event").focus();
});