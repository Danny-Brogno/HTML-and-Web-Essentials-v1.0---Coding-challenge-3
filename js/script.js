// HEADER DROPDOWN MENU START

function showAndHide() {
  $(".dropdown").toggleClass("hide");
  $(".dropdown").toggleClass("menu-on");
  $(".drop-links").toggleClass("menu-off");
  $("main").toggleClass("blur");
};

function leaveMenu() {
  $(".dropdown").addClass("hide");
};

// HEADER DROPDOWN MENU END

// HEADER MANUAL CAROUSEL START

function previousClick() {

  var currentSentence = $(".active");

  if (currentSentence.hasClass("start")) {

    var previousSentence = $("h1.end");
    currentSentence.removeClass("active");
    previousSentence.addClass("active");

  } else {

    var previousSentence = currentSentence.prev("h1");
    currentSentence.removeClass("active");
    previousSentence.addClass("active");
  }
}

function nextClick() {

  var currentSentence = $(".active");

  if (currentSentence.hasClass("end")) {

    var nextSentence = $("h1.start");
    currentSentence.removeClass("active");
    nextSentence.addClass("active");

  } else {

    var nextSentence = currentSentence.next("h1");
    currentSentence.removeClass("active");
    nextSentence.addClass("active");
  }
}

// HEADER MANUAL CAROUSEL END

// MAIN AUTOMATIC CAROUSEL START 

 document.addEventListener("DOMContentLoaded", function(){
  $('#slider>li:gt(0)').hide(); 
   setInterval(function() {
      $('#slider > li:first')
        .fadeOut(1000)
        .next()
        .fadeIn(1000)
        .end()
        .appendTo('#slider');
    }, 2000);
  
 }); 

// MAIN AUTOMATIC CAROUSEL END

/* INIT */
function init () {
  $(".fa-chevron-right").click(nextClick);
  $(".fa-chevron-left").click(previousClick);
  $(".fa-bars").click(showAndHide);
  $(".dropdown").mouseleave(leaveMenu);
};

$(document).ready(init);