// Loading Screen
window.addEventListener("load", function(){
    document.getElementById("loader").style.display="none";
});

// Page Transition
document.querySelectorAll("a").forEach(link=>{
    if(link.href.includes(".html")){
        link.addEventListener("click", function(e){
            e.preventDefault();
            document.body.classList.add("fade-out");
            setTimeout(()=>{
                window.location = link.href;
            },400);
        });
    }
});

// Scroll Reveal
window.addEventListener("scroll", reveal);
function reveal(){
    document.querySelectorAll(".card").forEach(card=>{
        let windowHeight = window.innerHeight;
        let elementTop = card.getBoundingClientRect().top;
        if(elementTop < windowHeight - 100){
            card.classList.add("show");
        }
    });
}

// LOGIN SYSTEM
function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user==="admin" && pass==="1234"){
        localStorage.setItem("loggedIn", "true");
        alert("เข้าสู่ระบบสำเร็จ");
        window.location="index.html";
    }else{
        alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
}
document.addEventListener("DOMContentLoaded", function(){

    // Page Transition
    document.querySelectorAll("a").forEach(link=>{
        if(link.href.includes(".html")){
            link.addEventListener("click", function(e){
                e.preventDefault();
                document.body.classList.add("fade-out");
                setTimeout(()=>{
                    window.location = link.href;
                },400);
            });
        }
    });

    // Scroll Reveal
    function reveal(){
        document.querySelectorAll(".card").forEach(card=>{
            let windowHeight = window.innerHeight;
            let elementTop = card.getBoundingClientRect().top;
            if(elementTop < windowHeight - 100){
                card.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", reveal);
    reveal();

});

