function validateForm() {
    let x = document.forms["contactform"]["firstname"].value;
    let y = document.forms["contactform"]["lastname"].value;
    let z = document.forms["contactform"]["con_num"].value;
    let m = document.forms["contactform"]["e-mail"].value;
    let n = document.forms["contactform"]["subject"].value;
    if (x== ""||y == ""||z == ""||m == ""||n == "") {
      alert("Form must be fully filled.");
      return false;
    }
}
//dynamic tabs pane fade
$(document).ready(function(){
  $(".nav-tabs a").click(function(){
      $(this).tab('show');
    });
});

$(document).ready(function(){
  $(".header_top a").click(function(){
    $(this).tab('show');
  });
});

$(document).ready(function(){
  $(".home_courses_column a").click(function(){
    $(this).tab('show');
  });
});

$(document).ready(function(){
  $("#course_list a").click(function(){
    $(this).tab('show');
  });
});

/*$(document).ready(function(){
  $("#regbacktohome a").click(function(){
    $(this).tab('show');
  });
});*/

/*$(document).ready(function(){
  $(".regbtn ").click(function(){
    $(this).tab('show');
  });
});*/

$(document).ready(function(){
  $("#individual_course_button a").click(function(){
    $(this).tab('show');
  });
});

$(document).ready(function(){
  $(".sitemap-tabs a").click(function(){
    $(this).tab('show');
  });
});

$(document).ready(function(){
  $(".footer_link a").click(function(){
    $(this).tab('show');
  });
});
/*function validate() {
    var firstname=document.getElementById("firstname").value;
    //alert(firstname);
    if(firstname.length<3){
      alert("enter valid name");  
    }
}*/

// register and admin register pages
function addDetail(){
  var fname = document.forms.register.firstname.value;
  var lname = document.forms.register.lastname.value;
  var email = document.forms.register.email.value;
  var course = document.forms.register.course.value;
  var connumber = document.forms.register.contactnumber.value;
  var idnumber = document.forms.register.nicnumber.value;
  var alstream = document.forms.register.alstream.value;
  var pname = document.forms.register.parentname.value;
  var pnumber = document.forms.register.parentnumber.value;
  var gender = document.forms.register.gender.value;

  const detail = JSON.stringify([fname, lname, email, course, connumber, alstream, pname, pnumber, gender]);
  localStorage.setItem(idnumber, detail);
  showAll();

  console.log(detail);
}
function editDetail(){
  var idnumber = document.forms.register.nicnumber.value;
  let data = JSON.parse(localStorage.getItem(idnumber));
  document.forms.register.firstname.value = data[0];
  document.forms.register.lastname.value = data[1];
  document.forms.register.email.value = data[2];
  document.forms.register.course.value = data[3];
  document.forms.register.contactnumber.value = data[4];
  document.forms.register.alstream.value = data[5];
  document.forms.register.parentname.value = data[6];
  document.forms.register.parentnumber.value = data[7];
  document.forms.register.gender.value = data[8];
}
function deleteDetail(){
  var idnumber = document.forms.register.nicnumber.value;
  localStorage.removeItem(idnumber);
  showAll();
}

function clearAll(){
  localStorage.clear();
  showAll();
}

function showAll(){
  var key = "";
  var list = "<tr><th>NIC Number</th><th>First Name</th><th>Last Name</th><th>E-mail</th><th>Course</th><th>Contact Num.</th><th>A\L Stream</th><th>Parent name</th><th>Parent number</th><th>Gender</th></tr>\n";
  var i= 0;
  if(localStorage.length == 0){
      list += "<tr><th>Empty</th><th>Empty</th><th>Empty</th><th>Empty</th><th>Empty</th><th>Empty</th><th>Empty</th><th>Empty</th><th>Empty</th><th>Empty</th></tr>\n";
  }
  else{
      for(i=0; i<localStorage.length; i++){
          key=localStorage.key(i);
          let data = JSON.parse(localStorage.getItem(key));
          list += "<tr><td>" + key + 
            "</td>\n<td>" + data[0] +
            "</td>\n<td>" + data[1] + 
            "</td>\n<td>" + data[2] + 
            "</td>\n<td>" + data[3] + 
            "</td>\n<td>" + data[4] +
            "</td>\n<td>" + data[5] +
            "</td>\n<td>" + data[6] +
            "</td>\n<td>" + data[7] +
            "</td>\n<td>" + data[8] + "</td></tr>\n";
      }
  }
  document.getElementById('list').innerHTML = list;
}