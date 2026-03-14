// Quick-Recap of Js

 
function btn(){
    
    // window.alert('Succefully');
    document.body.innerHTML=

`

<header>
<div class = "hero">
<button type id="herobtn" ="button" onclick ="herobtn()"><i> Codee <mark>life<mark><br>  Acade<mark>my<mark> </i></button>

</div>

<nav class ="nav-hero">

<button class="nav-btn" type="submit"  onclick="service()"> Service</button>
<button class="nav-btn"  type="submit" onclick="Courses()">Courses</button>
<button class="nav-btn"  type="submit" onclick="About()">About</button>
<button class="nav-btn"  type="submit" onclick="Contact()">Contact</button>



</nav>
<div id="log">
<button type="submit" class="in-up " onclick = "log()"  >Log Out</button>
</div>
</header>
<div id =  "Wrapper">
 
<div class="welcome">
 <h2 class="wel">Welcome to Codeelife Academy</h2> <br>
</div>

 <div class="btn">
  <button class = "welbtn">What You can Learn </button>
  <button type= "button" class = "welbtn " onclick="enroll()">Enroll with us now</button>
  </div>
<br>

<section id="my-offer" class="my-offer">

<div class = "offer">

<div class = "offer-card">
  <p class="offer-boad ">HTML & CSS for building web pages</p>
</div>

<div class = "offer-card">
  <p class="offer-boad" id="boad">Modern UI/UX basics</p>
</div>

<div class = "offer-card">
  <p class="offer-boad">Javascript for interactive websites</p>
</div>

</div>

<div class = "offer2">

<div class = "offer-card">
  <p class="offer-boad ">Modern frontend development with React</p>
</div>

<div class = "offer-card">
  <p class="offer-boad">Responsive web design </p>
</div>

<div class = "offer-card">
  <p class="offer-boad">Real-world web development projects</p>
</div>

</div>
</section>
<hr>

<section id= "enroll" class= "enroll">
<h2 class ="h22">What We Offer You / Why Enroll With Us</h2>
<div id="enroll-card">
<p class = "enroll-me">Practical coding skills through real projects<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">Modern web development training<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">Hands-on project experience<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">Structured step-by-step learning<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">Career-focused training<p>
</div>
<div id="enroll-card">
<p class = "enroll-me"> Supportive learning environment<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">Affordable pricing<p>
</div>
</section>








<footer>
@All right reserved by Olawole Samuel Abulatan</footer>
</footer>
</div>
`

}


function enroll(){
  document.body.innerHTML =   `
      
  <div class="form1">
      <div id= "X" >
       <button id="XX" onclick="XX()">X</button>
      </div 
        <form action="https://formspree.io/f/abcdxyz" method="post">
        <h2 class="demo">Enroll now</h2>
          <label class="labelsystem">Available Courses</label>
              <br>
              <select id="">
               <option id="" name="">Front-end development</option> 
               <option id="" name="">Back-end development</option> 
               <option id="" name="">Full Stack development</option> 
               <option id="" name="">Data science </option> 
               
              </select>
              <br>
          <label class="labelsystem">Course duration </label>
              <br>
              <select id="">
               <option id="" name="">1-3 Months: $50</option> 
               <option id="" name="">1-6 Months:$100</option> 
               <option id="" name="">1-12 Months:$180</option> 
               
               
              </select>
              <br>

              <label class="labelsystem">Your Full Name</label> <br>
              <input type="text" placeholder="Enter your full name" checked> 
              <br>

                <label class="labelsystem">Your Phone Number</label> <br>
                <input type="number" placeholder="Enter your phone number" checked> <br>

            <label class="labelsystem">Your Email Address</label> <br>
            <input type="email" placeholder="Enter your Email" pattern=""> <br>
               <button type="button" id="sendcodeBtn">Send Payment verification Code</button> <br>
            <input type="email"  placeholder="Enter Payment verification Code " pattern="" inputmode="email" role="alert">
            <br>
            <div id="Submit">
            <button type= "submit" class="in-up"">Submit</button>
            <input type="hidden" name="_gotcha" style="display:none;">

            </div>

             
        </form>
        </div>
        `

}


function XX(){
   document.body.innerHTML=

`

<header>
<div class = "hero">
<button type id="herobtn" ="button" onclick ="herobtn()"><i> Codee <mark>life<mark><br>  Acade<mark>my<mark> </i></button>

</div>

<nav class ="nav-hero">

<button class="nav-btn" type="submit"  onclick="service()"> Service</button>
<button class="nav-btn"  type="submit" onclick="Courses()">Courses</button>
<button class="nav-btn"  type="submit" onclick="About()">About</button>
<button class="nav-btn"  type="submit" onclick="Contact()">Contact</button>



</nav>
<div id="log">
<button type="submit" class="in-up " onclick = "log()"  >Log Out</button>
</div>
</header>
<div id =  "Wrapper">
 
<div class="welcome">
 <h2 class="wel">Welcome to Codeelife Academy</h2> <br>
</div>

 <div class="btn">
  <button class = "welbtn">What we can offer you</button>
  <button type= "button" class = "welbtn " onclick="enroll()">Enroll with us now</button>
  </div>
<br>

<section id="my-offer" class="my-offer">
<div class = "offer">
<div class = "offer-card">
  <p class="offer-boad ">We will you improve coding effiency</p>
</div>
<div class = "offer-card">
  <p class="offer-boad">We will help you improve coding effiency</p>
</div>
<div class = "offer-card">
  <p class="offer-boad">We will help you improve coding effiency</p>
</div>

</div>
<div class = "offer">
<div class = "offer-card">
  <p class="offer-boad ">We will you improve coding effiency</p>
</div>
<div class = "offer-card">
  <p class="offer-boad">We will help you improve coding effiency</p>
</div>
<div class = "offer-card">
  <p class="offer-boad">We will help you improve coding effiency</p>
</div>
</section>
<hr>

<section id= "enroll" class= "enroll">
<h2 class ="h22">Why you should enroll with us</h2>
<div id="enroll-card">
<p class = "enroll-me">We will help you improve coding effiency<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">We will help you improve coding effiency<p>
</div>
<div id="enroll-card">
<p class = "enroll-me"> We will help you improve coding effiency<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">We will help you improve coding effiency<p>
</div>
<div id="enroll-card">
<p class = "enroll-me">We will help you improve coding effiency<p>
</div>
<div id="enroll-card">
<p class = "enroll-me"> We will help you improve coding effiency<p>
</div>
</section>








<footer>
@All right reserved by Olawole Samuel Abulatan</footer>
</footer>
</div>
`
}

