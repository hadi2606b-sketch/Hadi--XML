 async function studentdata() {

    var response = await fetch("./student.json")

    if( !response.ok){
    throw Error `HTTPs Status ${response.status}`  
    }

    var sd = document.getElementById("studentdata")
    var data = await response.json();
     
    data.forEach(function(item){
        sd.innerHTML +=  "<tr><td>" + item.id + "</td>"
        +"<td>"+ item.name + "</td>"
         + "<td>" + item.age + "</td>"
         + "<td>" + item.hobbies + "</td>"
         + "<td>" + item.courseprice+ "</td>"
         + "<td>" + item.course + "</td>"
         "</tr>"

    })

} 

studentdata()


   


  