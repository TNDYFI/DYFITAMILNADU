(function(){
  "use strict";
  var track=document.getElementById("dyfiMomentsTrack");
  if(!track)return;
  var prev=document.querySelector(".dyfi-moments__prev"),next=document.querySelector(".dyfi-moments__next");
  function step(){var card=track.querySelector(".dyfi-moments__item");return card?card.getBoundingClientRect().width+16:300}
  prev&&prev.addEventListener("click",function(){track.scrollBy({left:-step(),behavior:"smooth"});});
  next&&next.addEventListener("click",function(){track.scrollBy({left:step(),behavior:"smooth"});});
  var down=false,start=0,left=0;
  track.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"){down=true;start=e.clientX;left=track.scrollLeft;track.setPointerCapture(e.pointerId);}});
  track.addEventListener("pointermove",function(e){if(down)track.scrollLeft=left-(e.clientX-start);});
  ["pointerup","pointercancel","lostpointercapture"].forEach(function(ev){track.addEventListener(ev,function(){down=false;});});
})();