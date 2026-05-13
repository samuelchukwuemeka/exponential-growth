/*
    Copyright 2018 - Samuel Dominic Chukwuemeka (Samdom For Peace)
    www.samuelchukwuemeka.com
    www.chukwuemekasamuel.com
    www.chukwuemeka-samuel.appspot.com
    www.exponential-growth.appspot.com
    www.exponential-decay.appspot.com
    www.exponents-logarithms.appspot.com
*/

"use strict";

// Solutions to the Questions
function solutions(solution) {
    var e = document.getElementById(solution);
    if (e.style.display === 'block' || e.style.display ==='') e.style.display = 'none';
    else e.style.display = 'block';
}



function toggle(id) {
    var e = document.getElementById(id);
    if (e.style.display === 'none')
        e.style.display = 'inline-block';
    else
        e.style.display = 'none';
}


// Given: growth rate
// Calculate the doubling time
document.getElementById("growth3").addEventListener("submit", growth3);

function growth3(event) {
    event.preventDefault();
    event.stopPropagation;

    var growthRate3 = parseFloat(document.getElementById("growthRate3").value, 10) || 0,
        growthRateUnit3 = document.getElementById("growthRateUnit3").value,
        doublingTime3;
       
        if (growthRateUnit3 === "percent") {
            growthRate3 = growthRate3 / 100;
        }
        
        doublingTime3 = Math.LN2 / growthRate3;
                
    document.getElementById("doublingTime3").innerHTML = "The doubling time is " + doublingTime3;
}


// Given: doubling time
// Calculate the growth rate
document.getElementById("growth4").addEventListener("submit", growth4);

function growth4(event) {
    event.preventDefault();
    event.stopPropagation;

    var doublingTime4 = parseFloat(document.getElementById("doublingTime4").value, 10) || 0,
        growthRate4;
           
        growthRate4 = Math.LN2 / doublingTime4;
                
    document.getElementById("growthRate4").innerHTML = "The growth rate is " + growthRate4 + " or " + (growthRate4 * 100) + "%";
}


// Given: initial amount, growth rate, time
// Calculate other details
document.getElementById("growth1").addEventListener("submit", growth1);

function growth1(event) {
    event.preventDefault();
    event.stopPropagation;

    var initialAmount1 = parseFloat(document.getElementById("initialAmount1").value, 10) || 0,
        growthRate1 = parseFloat(document.getElementById("growthRate1").value, 10) || 0,
        growthRateUnit1 = document.getElementById("growthRateUnit1").value,
        time1 = parseFloat(document.getElementById("time1").value, 10) || 0,
        doublingTime1,
        futureAmount1;
       
        if (growthRateUnit1 === "percent") {
            growthRate1 = growthRate1 / 100;
        }
        
        doublingTime1 = Math.LN2 / growthRate1;
        
        futureAmount1 = initialAmount1 * Math.exp(growthRate1 * time1);
        
                
    document.getElementById("growthFunction1").innerHTML = "The growth function is " + initialAmount1 + "&escr;<sup>" + growthRate1 + "t</sup>";
    document.getElementById("doublingTime1").innerHTML = "The doubling time is " + doublingTime1;
    document.getElementById("futureAmount1").innerHTML = "The future amount is " + futureAmount1;
}


// Given: initial amount, growth rate, future amount
// Calculate other details
document.getElementById("growth2").addEventListener("submit", growth2);

function growth2(event) {
    event.preventDefault();
    event.stopPropagation;

    var initialAmount2 = parseFloat(document.getElementById("initialAmount2").value, 10) || 0,
        growthRate2 = parseFloat(document.getElementById("growthRate2").value, 10) || 0,
        growthRateUnit2 = document.getElementById("growthRateUnit2").value,
        futureAmount2 = parseFloat(document.getElementById("futureAmount2").value, 10) || 0,
        doublingTime2,
        time2;
       
        if (growthRateUnit2 === "percent") {
            growthRate2 = growthRate2 / 100;
        }
        
        doublingTime2 = Math.LN2 / growthRate2;
        
        time2 = Math.log(futureAmount2 / initialAmount2) / growthRate2;
        
                
    document.getElementById("growthFunction2").innerHTML = "The growth function is " + initialAmount2 + "&escr;<sup>" + growthRate2 + "t</sup>";
    document.getElementById("doublingTime2").innerHTML = "The doubling time is " + doublingTime2;
    document.getElementById("time2").innerHTML = "The time is " + time2;
}


// Given: initial amount, time, doubling time
// Calculate other details
document.getElementById("growth5").addEventListener("submit", growth5);

function growth5(event) {
    event.preventDefault();
    event.stopPropagation;

    var initialAmount5 = parseFloat(document.getElementById("initialAmount5").value, 10) || 0,
        time5 = parseFloat(document.getElementById("time5").value, 10) || 0,
        doublingTime5 = parseFloat(document.getElementById("doublingTime5").value, 10) || 0,
        growthRate5,
        futureAmount5;
       
        growthRate5 = Math.LN2 / doublingTime5;
        
        futureAmount5 = initialAmount5 * Math.pow(2, (time5/doublingTime5));
        
    
    document.getElementById("growthRate5").innerHTML = "The growth rate is " + growthRate5 + " or " + (growthRate5 * 100) + "%";
    document.getElementById("growthFunction5").innerHTML = "The growth function is " + initialAmount5 + "&escr;<sup>" + growthRate5 + "t</sup>";
    document.getElementById("futureAmount5").innerHTML = "The future amount is " + futureAmount5;
}


// Given: initial amount, time, future amount
// Calculate other details
document.getElementById("growth6").addEventListener("submit", growth6);

function growth6(event) {
    event.preventDefault();
    event.stopPropagation;

    var initialAmount6 = parseFloat(document.getElementById("initialAmount6").value, 10) || 0,
        time6 = parseFloat(document.getElementById("time6").value, 10) || 0,
        futureAmount6 = parseFloat(document.getElementById("futureAmount6").value, 10) || 0,
        growthRate6,
        doublingTime6,
        numerator;

        numerator = Math.log(futureAmount6 / initialAmount6);
        
        growthRate6 = numerator / time6;
       
        doublingTime6 = (time6 * Math.LN2) / numerator;  
              
    
    document.getElementById("growthRate6").innerHTML = "The growth rate is " + growthRate6 + " or " + (growthRate6 * 100) + "%";
    document.getElementById("growthFunction6").innerHTML = "The growth function is " + initialAmount6 + "&escr;<sup>" + growthRate6 + "t</sup>";
    document.getElementById("doublingTime6").innerHTML = "The doubling time is " + doublingTime6 + " appropriate units";
}