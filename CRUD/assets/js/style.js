var rform = document.getElementById("register")
var names = document.getElementById("inputname4")
var email = document.getElementById("inputEmail4")
var password = document.getElementById("inputPassword")
var nums = document.getElementById("inputnum")
var address = document.getElementById("inputAddress")
var city = document.getElementById("inputcity")
var states = document.getElementById("inputState")
var zip = document.getElementById("inputZip")
var ud = document.getElementById("user-data")

rform.onsubmit = function (e){
    e.preventDefault();
    var user = {
        names:names.value,
        email:email.value,
        password:password.value,
        nums:nums.value,
        address:address.value,
        city:city.value,
        states:states.value,
        zip:zip.value
    }

    localStorage.setItem("user", JSON.stringify(user))
}

    var datalist = localStorage.getItem("user")

    var data = JSON.parse(datalist)

   ud.innerHTML += "<tr><td>"+data.names+"</td>"
   +"<td>"+data.email+"</td>"
   +"<td>"+data.password+"</td>"
   +"<td>"+data.nums+"</td>"
   +"<td>"+data.address+"</td>"
   +"<td>"+data.city+"</td>"
   +"<td>"+data.states+"</td>"
   +"<td>"+data.zip+"</td>"
   "</tr>"
   