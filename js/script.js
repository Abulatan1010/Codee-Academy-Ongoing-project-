 function Signup(){
    document.body.innerHTML = 
    window.alert(' Sign Up Succefully');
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
function btn1(){
    // alert('Succesfully enrolled!')
    document.body.innerHTML =   `
    <div class="form1">
      <div id= "X" >
       <button id="XX" onclick="X()">X</button>
      </div 
        <form action="https://formspree.io/f/abcdxyz" method="post">
        <h2 class="demo">Create a new Account</h2>
              <input type="text" placeholder="Your Full name" checked> <br>
              
               <input type="password" placeholder="Create new password" checked> 
                 <input type="checkbox" id="show"> Show Password <br>
            <input type="password" placeholder="Confirm new password" checked> 
              <input type="checkbox" id="show"> Show Password <br>
            <input type="email" placeholder="Enter Email" pattern=""> <br>
             <button type="button" id="sendcodeBtn">Send verification Code</button> <br>
            <input type="email"  placeholder="Enter verification Code " pattern="" inputmode="email" role="alert">
            <br>
            
            <div id="Sigup">
            <button type= "submit" class="in-up"  onclick = "Signup()">Sign Up</button>

            </div>

              <h2 class="demo">Login to existing Account</h2>
               <input type="text" placeholder="Enter Password" pattern="[123345567890]"> <br>
            <input type="emaii" placeholder="Enter Email" pattern=""> <br>
               <button type="button" id="sendcodeBtn">Send verification Code</button> <br>
            <input type="email"  placeholder="Send verification Code " pattern="" inputmode="email" role="alert">
            <br>
               <button type="submit" class="in-up" onclick="btn()">Login</button>
               
        </form>
        </div>
        
        `
        


        
}

//Log out from the website
function log(){
    document.body.innerHTML =`
    <div id="signup-page">
       

        <form action="https://formspree.io/f/abcdxyz" method="post">
            <label for=""> <h2 id="homename" >Welcome to Codeelife Academy</h2></label>
            <input type="password" id="pass" placeholder="Enter Password">
             <input type="checkbox" id="show"> Show Password <br>
           
            
            <input type="email" placeholder="Enter Email" pattern="require " enterkeyhint="enter"><br> 
            <button type="button" id="sendcodeBtn">Send verification Code</button> <br>
             <input type="text"  placeholder="Email verification Code " pattern="" >
            <br>
            
               <button type="submit" class="in-up" onclick="btn()">Login</button>
                <button type="submit" class="in-up" onclick="btn1()">Sign Up</button>
                <input type="hidden" name="_gotcha" style="display:none;">
        </form>

        
           
        </option>
    </div>
    <style>
    `
}

//Return to the homapage from signup page
function X(){
  
   document.body.innerHTML=

`
<div id="signup-page">
       

        <form action="https://formspree.io/f/abcdxyz" method="post">
            <label for=""> <h2 id="homename" >Welcome to Codeelife Academy</h2></label>
            <input type="password" id="pass" placeholder="Enter Password">
             <input type="checkbox" id="show"> Show Password <br>
           
            
            <input type="email" placeholder="Enter Email" pattern="require " enterkeyhint="enter"><br> 
            <button type="button" id="sendcodeBtn">Send verification Code</button> <br>
             <input type="text"  placeholder="Email verification Code " pattern="" >
            <br>
            
               <button type="submit" class="in-up" onclick="btn()">Login</button>
                <button type="submit" class="in-up" onclick="btn1()">Sign Up</button>
                <input type="hidden" name="_gotcha" style="display:none;">
        </form>

        
           
        </option>
    </div>
    <style>

`
}