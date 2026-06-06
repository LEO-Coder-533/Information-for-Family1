let users =[{user:"aly" , pass:5553 , email:"alyalysdn@gmail.com" , phoneNumber:"201010030430" , birth:2012},{user:"heba" , pass:2211 , email:"Hobehelmy@gmail.com" , phoneNumber:"201008777895" , birth:1982} , {user:"mohamed" , pass:9247 , email:"MohamedSBN@gmail.com" , phoneNumber:"201000328938" , birth:1981} , {user:"omr" , pass:7890 , email:"omromrsbn@gmail.com" , phoneNumber:"201212030918" , birth:2012}]
function showFeaturesMenu(){
    let selectedName = document.getElementById("Users-names").value;
    let selectedFeature = document.getElementById("Users-features");
    if(selectedName != "") {
        document.getElementById("Users-features").style.display = "inline-block";
    } else{
         document.getElementById("Users-features").style.display = "none";
    }
}
function FoundInfo(){
    let selectedUser = document.getElementById("Users-names").value;
    let selectedFeature = document.getElementById("Users-features").value;

    if(selectedUser === "" || selectedFeature === "") {
    document.getElementById("Featureshow").innerHTML = "من فضلك اختر الاسم والميزة أولاً";
    return;
  }

  let foundUser = users.find(u => u.user === selectedUser)
  if(foundUser){
    let result = foundUser[selectedFeature]
    document.getElementById("Featureshow").innerHTML = `The ${selectedFeature} is: ${result}`
  }
}