// Treasure-map rendering and sailing animation.

function renderMap(sailFrom, sailTo){
  document.getElementById("levelView").style.display = "none";
  var mapView = document.getElementById("mapView");
  mapView.style.display = "block";
  mapView.innerHTML = "";

  var h1 = document.createElement("div");
  h1.className = "headerTitle";
  h1.textContent = " Meow Orange's Map! ";

  var h2 = document.createElement("div");
  h2.className = "headerSub";
  h2.textContent = "Count to 100 to find the treasure!";

  mapView.appendChild(h1);
  mapView.appendChild(h2);

  var chart = document.createElement("div");
  chart.id = "chart";
  mapView.appendChild(chart);

  var svgNS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(svgNS,"svg");
  svg.setAttribute("width","100%");
  svg.setAttribute("height","100%");
  svg.style.position = "absolute";
  svg.style.top = "0";
  svg.style.left = "0";
  chart.appendChild(svg);

  var gearBtn = document.createElement("button");
  gearBtn.id = "parentGearBtn";
  gearBtn.innerHTML = "⚙️";
  gearBtn.setAttribute("aria-label", "Parent unlock");
  gearBtn.addEventListener("click", openParentModal);
  chart.appendChild(gearBtn);

  for(var i=0;i<positions.length-1;i++){
    var a = positions[i], b = positions[i+1];
    var line = document.createElementNS(svgNS,"line");
    line.setAttribute("x1",a.x+"%");
    line.setAttribute("y1",a.y+"%");
    line.setAttribute("x2",b.x+"%");
    line.setAttribute("y2",b.y+"%");
    line.setAttribute("stroke", i < unlockedUpTo ? "#FF6B6B" : "#ffffffaa");
    line.setAttribute("stroke-width","5");
    line.setAttribute("stroke-dasharray","8,8");
    line.setAttribute("stroke-linecap","round");
    svg.appendChild(line);
  }

  islands.forEach(function(isl, i){
    var pos = positions[i];
    var unlocked = i <= unlockedUpTo;
    var completed = i < unlockedUpTo;
    var isGlowing = i === glowIdx;
    var dot = document.createElement("div");
    dot.className = "islandDot";
    dot.style.left = pos.x + "%";
    dot.style.top = pos.y + "%";

    var circle = document.createElement(unlocked ? "button" : "div");
    circle.className = "islandCircle" + (isGlowing ? " glow" : "");
    circle.setAttribute("data-idx", i);
    circle.style.background = unlocked ? "#FFEAA7" : "#DFE6E9";
    circle.style.borderColor = unlocked ? "#FFF" : "#B2BEC3";
    circle.style.opacity = unlocked ? "1" : "0.8";

    if(unlocked){
      circle.innerHTML = "&#x" + isl.icon.toString(16) + ";";
      circle.addEventListener("click", (function(idx){ return function(){ startLevel(idx); }; })(i));
    } else {
      circle.innerHTML = "🔒";
      circle.style.fontSize = "18px";
    }
    dot.appendChild(circle);

    if(completed){
      var check = document.createElement("div");
      check.className = "islandCheck";
      check.textContent = "★";
      dot.appendChild(check);
    }

    var label = document.createElement("div");
    label.className = "islandLabel" + (isGlowing ? " glow" : "");
    label.style.color = unlocked ? "#2D3436" : "#636E72";
    label.textContent = isl.name;
    dot.appendChild(label);
    chart.appendChild(dot);
  });

  var ship = document.createElement("div");
  ship.id = "shipEl";
  ship.innerHTML = "⛵";
  ship.style.cssText = "position:absolute;font-size:32px;pointer-events:none;transition:top 1.6s ease-in-out,left 1.6s ease-in-out;z-index:8;filter:drop-shadow(0 4px 4px rgba(0,0,0,0.15));";
  chart.appendChild(ship);
  sailShip(chart, ship, sailFrom, sailTo);
}

function sailShip(chart, ship, sailFrom, sailTo){
  var chartRect = chart.getBoundingClientRect();
  function place(i, animate){
    var pos = positions[i];
    var top = (pos.y/100)*chartRect.height - 18;
    var left = (pos.x/100)*chartRect.width - 18;
    if(!animate) ship.style.transition = "none";
    ship.style.top = top+"px";
    ship.style.left = left+"px";
    if(!animate) requestAnimationFrame(function(){ ship.style.transition = "top 1.6s ease-in-out,left 1.6s ease-in-out"; });
  }

  if(sailFrom !== undefined && sailTo !== undefined){
    place(sailFrom, false);
    setTimeout(function(){
      place(sailTo, true);
    }, 300);
    return;
  }

  place(0, false);
  var step = 1;
  function next(delay){
    if(step > unlockedUpTo || step > islands.length-1) return;
    setTimeout(function(){
      place(step, true);
      step++;
      next(1700);
    }, delay);
  }
  if(unlockedUpTo > 0) next(300);
}
