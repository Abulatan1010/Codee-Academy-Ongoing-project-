// document.body.style.cssText = `
 

// ` 


const style = document.createElement('style') ;
style.textContent = `
*{
padding:0;
margin:0;
box-sizing:border-box;

}
body{
background-image:url('images/back.jpeg');
color:white;
object-fit: cover;
opacity:70%;
height:100vh;
font-family:san serif;
font-weight:bold;
line-height:1.6rem;
  
}

#signup-page{
background-color:gray;
display:flex;
justify-content: center;
align-items:center;
height:100vh;
 

}
 form{
 
 background-color: black;
padding: 100px;
font-size:20px;
border-radius:70px;
 }

 label{
  margin-bottom:50%;
 }
  #homename{
  28px;
  margin-bottom:40px;
  }
 input{

 font-size:12px;
 font-weight:bold;
 font-family:san-serif;
 padding:10px;

 margin:10px;
 }

 .in-up{
 font-size:12px;
 font-weight:bold;
 font-family:san-serif;
 padding:10px;
 margin:10px;
 text-align:center;
 }
 #herobtn{
  font-size:19px;
  font-weight:bold;
  color:black;
  background-color:transparent;
  padding:10px;
 border: none;
 cursor:pointer;

 }
 mark{
 color:white;
  background-color:black;
  border-radius:10px;
 }

 .welcome{
display:flex;
  padding:20px 80px;
  font-size:24px;
  justify-content:center;
  
 }
  .wel{
   margin-top:40px;
  }
  .btn{
  display:flex;
  
 justify-content:center;
 
  }
.welbtn{
 padding:15px;
 gap:2px;
  font-size:20px;
  
 }

 .welbtn:hover{
  background-color:black;
  color:white;

 }

 nav ul{
margin: 0px 10px;
gap:5px;


 }
.nav-btn{
background-color:black;
color:white;
padding:10px;
border: none;
 cursor:pointer;
 font-size:16px;
}
 .nav-btn:hover{
  background-color:white;
  color:mediumblue;
  }
#Wrapper {
 background-color:black;
 height:100vh;
 margin:0;

 
}
 header{
  display: flex;
  justify-content:space-between;
   background-color: aqua;
 padding: 30px;


 }
 .my-offer{
 padding:2% 8%;
 }


 .offer{ 
 margin-top:30px;
 display:flex;
 justify-content:space-between;
 background-color:black;
 gap:3px;
 
 }
.offer2{
 margin-top:50px;
 display:flex;
 justify-content:space-between;
 
 background-color:black;
 gap:3px;
 
 }
 hr{
 color:white;
 margin-top:20px;
 }

 .offer-boad{
 border: 1px solid white;
font-size:20px;
padding:40px

 }


.offer-card:hover{
background-color:white;
  color:black;
}
.enroll{
 margin-top:50px;
 background-color:black;
 padding:2% 8%;

  
}
 .h22{
 background-color:aqua;
 color:black;
 padding:40px;
 width:400px
 
 }

 .enroll-me{

  background-color:white;
  color:black;
  border:1px solid black;
   border-radius:30px;
  padding:20px;
 }
  #enroll-card{
   
   -webkit-transition: 2s;
  transition: width 2s height 4s;
   width:600px;
  margin-top:30px;
  margin-bottom:30px;
  }

  #enroll-card:hover{
  width:400px;
  height:100px;
  
  }

 .log1{
text-decoration:none;
  background-color:White;
  color:red;
  padding:10px;
  font-weight:bold;
  font-family:san serif;
  font-size:16px;
}

.form1{
background-color:aqua;
padding:2% 6%;
padding:20px;
font-size:20px;

}

.demo{
  margin-top:30px;
  margin-bottom:30px;
  background-color:black;
  color:aqua;
  Width:250px;
  padding:10px;

}

#X{
float:right;


}

#XX{
font-size:18px;
color:black;
padding:7px;
border-radius:50px;
border-line:none;
}



.labelsystem{
 background-color:black;
  color:aqua;
  Width:200px;
   padding:8px;
  margin-bottom:20px;
}
  select{
  margin-bottom:40px;
  }

 footer{
 background-color:black;
 text-align:center;




 }

@media(max-width:650px){

#signup-page{
  padding:90px;
  
}
#homename{
font-size:17px;
}
.welcome, .btn{
padding:20px 40px;
font-size:17px;
}
nav-hero ,nav-btn{
display:block;
justify-content:space-between;
}

.my-offer{
 padding:2% 8%;
}
 .offer{
 margin-top:30px;
 display:block;
 justify-content:space-between;
 background-color:black;
 gap:3px;
 
 }

  .offer2{
  margin-top:30px;
 display:block;
 justify-content:space-between;
 background-color:black;
 gap:3px;
 
 }

 .enroll{

 background-color:black;
 padding:2% 8%;

  
}
  .h22{
 background-color:aqua;
 color:black;
 padding:30px;
 width:350px;
 margin-top:0px;
 }
 .enroll-me{
  background-color:white;
  color:black;
  border:1px solid black;
   border-radius:30px;
  padding:40px;
  width:350px;
 }
}

`


document.head.append(style);

