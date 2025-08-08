function validate(){
    let uname=document.querySelector("#uname");
    let pwd=document.querySelector("#pwd");

    if(uname.value=="" || pwd.value=="")
    {
         uname.style.border="3px solid red";
         document.querySelector("#lbl").style.visibility="visible";
       
        // alert("invalid date");
        return false;
    }
    else{
        alert("valid data");
        return true;
    }
}