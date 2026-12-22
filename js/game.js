// Number-path level generation, rendering, interactions, and win/fail logic.

var cols = 5, rows = 5;
var levelStart, levelEnd, path, target, lives, correctCount, cellNums, cellState, pathSet, pathCells, heroEl, heroPathIndex, gameOver, destIcon;

function buildPath(){
  var length = levelEnd - levelStart + 1;
  var target = {r: rows-1, c: cols-1};
  var result = null;
  function dfs(path, visited){
    if(result) return;
    var cur = path[path.length-1];
    if(path.length === length){
      if(cur.r===target.r && cur.c===target.c) result = path.slice();
      return;
    }
    var remaining = length - path.length;
    var dist = Math.abs(target.r-cur.r) + Math.abs(target.c-cur.c);
    if(dist > remaining) return;
    if((remaining-dist) % 2 !== 0) return;
    var dirs = [{r:1,c:0},{r:-1,c:0},{r:0,c:1},{r:0,c:-1}].sort(function(){return Math.random()-0.5;});
    for(var i=0;i<dirs.length;i++){
      var nr = cur.r+dirs[i].r, nc = cur.c+dirs[i].c;
      var k = nr+","+nc;
      if(nr<0||nr>=rows||nc<0||nc>=cols||visited[k]) continue;
      visited[k] = true;
      path.push({r:nr,c:nc});
      dfs(path, visited);
      path.pop();
      visited[k] = false;
      if(result) return;
    }
  }
  var visited = {"0,0":true};
  dfs([{r:0,c:0}], visited);
  return result || [{r:0,c:0}];
}

function buildDecoys(pathValues, count){
  var candidates = [];
  var lo = levelStart - 10, hi = levelEnd + 10;
  if(lo < 0){ hi += (0 - lo); lo = 0; }
  for(var n=lo;n<=hi;n++){ if(pathValues.indexOf(n)===-1) candidates.push(n); }
  for(var i=candidates.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=candidates[i]; candidates[i]=candidates[j]; candidates[j]=t; }
  return candidates.slice(0,count);
}

var LEVEL_BG_FALLBACK_GRADIENT = "linear-gradient(180deg, #FFF3D6 0%, #FFEAA7 100%)";

function setLevelBackground(idx){
  var levelView = document.getElementById("levelView");
  var fallback = document.getElementById("bgFallbackEmoji");
  var levelBg = islandStory[idx].bg;
  fallback.style.display = "none";
  fallback.textContent = "";
  levelView.style.backgroundImage = LEVEL_BG_FALLBACK_GRADIENT;
  if(!levelBg) return;
  var img = new Image();
  img.onload = function(){
    levelView.style.backgroundImage = "url('" + levelBg + "')";
  };
  img.onerror = function(){
    levelView.style.backgroundImage = LEVEL_BG_FALLBACK_GRADIENT;
    fallback.textContent = String.fromCodePoint(islands[idx].icon);
    fallback.style.display = "flex";
  };
  img.src = levelBg;
}

function startLevel(idx){
  if(idx === glowIdx) glowIdx = -1;
  currentLevel = idx;
  levelStart = idx*10;
  levelEnd = idx*10+10;
  destIcon = islands[idx].icon;
  document.getElementById("levelTitle").textContent = "Sail to " + islands[idx].name + "!";
  setLevelBackground(idx);
  renderSignage(idx);
  setupLevel();
  document.getElementById("mapView").style.display = "none";
  document.getElementById("levelView").style.display = "flex";
  document.getElementById("playArea").style.display = "none";
  document.getElementById("beginWrap").style.display = "flex";
  document.getElementById("levelView").classList.remove("playing");
  renderLives();
  renderVillainBadge(idx);
}

function renderSignage(idx){
  var story = islandStory[idx];
  var el = document.getElementById("signage");
  el.innerHTML =
    "<span class='signReason'>" + story.reason + "</span>" +
    "<span class='signClue'><span class='signIcon'>" + story.dangerIcon + "</span>" + story.clue + "</span>";
}

function setupLevel(){
  path = buildPath();
  while(path.length < (levelEnd-levelStart+1)) path = buildPath();
  target = levelStart; lives = 3; correctCount = 0; heroPathIndex = 0; gameOver = false;
  pathCells = path;
  var pathMap = {};
  for(var i=0;i<path.length;i++) pathMap[path[i].r+","+path[i].c] = levelStart+i;
  var pathValues = [];
  for(var i=0;i<path.length;i++) pathValues.push(levelStart+i);
  var decoyCount = rows*cols - pathValues.length;
  var decoys = buildDecoys(pathValues, decoyCount);
  cellNums = []; cellState = [];
  var di = 0;
  for(var r=0;r<rows;r++){ for(var c=0;c<cols;c++){
    var key = r+","+c;
    cellNums.push(pathMap[key] !== undefined ? pathMap[key] : decoys[di++]);
    cellState.push("bubble");
  }}
  pathSet = pathMap;
}

function renderVillainBadge(idx){
  document.getElementById("villainBadge").innerHTML = islandStory[idx].dangerIcon;
}

function renderLives(){
  var el = document.getElementById("lives"); el.innerHTML = "";
  for(var i=0;i<3;i++){
    var span = document.createElement("span");
    span.innerHTML = i < lives ? "❤️" : "🖤";
    span.style.opacity = i < lives ? "1" : "0.3";
    el.appendChild(span);
  }
}

function setMsg(t,c){
  var m = document.getElementById("msg");
  m.textContent = t;
  m.style.color = c || "#FF6B6B";
}

function isDestIdx(idx){ var last = pathCells[pathCells.length-1]; return idx === last.r*cols+last.c; }

function cellContent(idx,n,state){
  if(state==="hole") return {html: islandStory[currentLevel].dangerIcon, bg:"#FF7675", radius:"50%"};
  if(state==="path"){
    if(isDestIdx(idx)) return {html:"&#x"+destIcon.toString(16)+";<br><span style='font-size:13px; font-weight:bold;'>"+n+"</span>", bg:"#FFEAA7", radius:"50%"};
    return {html:"🐾<br><span style='font-size:13px; font-weight:bold; color:#00895D;'>"+n+"</span>", bg:"#55E6C1", radius:"18px"};
  }
  if(isDestIdx(idx)) return {html:"&#x"+destIcon.toString(16)+";<br><span style='font-size:13px; font-weight:bold;'>"+n+"</span>", bg:"#FFEAA7", radius:"50%"};
  return {html:String(n), bg:"#FFFFFF", radius:"50%"};
}

function renderGrid(){
  document.getElementById("restartWrap").style.display = "none";
  document.getElementById("winWrap").style.display = "none";
  document.getElementById("winItem").textContent = "";
  document.getElementById("winItem").style.display = "none";
  var grid = document.getElementById("grid"); grid.innerHTML = "";
  for(var idx=0; idx<cellNums.length; idx++){
    (function(n, idx){
      var btn = document.createElement("button");
      btn.className = "cellBtn";
      var info = cellContent(idx,n,cellState[idx]);
      btn.innerHTML = info.html;
      btn.style.borderRadius = info.radius;
      btn.style.background = info.bg;
      if(cellState[idx]==="bubble"){ btn.addEventListener("click", function(){ handleTap(n,idx); }); } else { btn.disabled = true; }
      grid.appendChild(btn);
    })(cellNums[idx], idx);
  }
  heroEl = document.createElement("div");
  heroEl.innerHTML = "🐱";
  heroEl.style.cssText = "position:absolute;font-size:36px;pointer-events:none;transition:top 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),left 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),transform 0.4s ease,opacity 0.4s ease;z-index:5;filter:drop-shadow(0 4px 4px rgba(0,0,0,0.15));";
  grid.appendChild(heroEl);
  positionHeroAtCell(pathCells[heroPathIndex], false, false);
}

function cellRectFor(r,c){ return document.getElementById("grid").children[r*cols+c].getBoundingClientRect(); }

function positionHeroAtCell(cell,animate,centered){
  var gridEl = document.getElementById("grid");
  var gridRect = gridEl.getBoundingClientRect();
  var btnRect = cellRectFor(cell.r,cell.c);
  var top = centered ? (btnRect.top-gridRect.top+btnRect.height/2-18) : (btnRect.top-gridRect.top-30);
  var left = btnRect.left-gridRect.left+btnRect.width/2-18;
  if(!animate) heroEl.style.transition = "none";
  heroEl.style.top = top+"px"; heroEl.style.left = left+"px";
  if(!animate) requestAnimationFrame(function(){ heroEl.style.transition = "top 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),left 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),transform 0.4s ease,opacity 0.4s ease"; });
}

function positionHeroAtIdx(idx,animate,centered){ positionHeroAtCell({r:Math.floor(idx/cols),c:idx%cols},animate,centered); }

function celebrateHero(destIdx){
  positionHeroAtIdx(destIdx,true,true);
  setTimeout(function(){
    heroEl.style.fontSize = "42px";
    var b=0; function bounce(){ heroEl.style.transform = b%2===0?"translateY(-12px)":"translateY(0)"; b++; if(b<6) setTimeout(bounce,220); }
    bounce();
  },420);
}

function fallIntoHole(idx){
  positionHeroAtIdx(idx,true,false);
  setTimeout(function(){
    positionHeroAtIdx(idx,true,true);
    heroEl.style.transform = "rotate(180deg) scale(0.7)";
    heroEl.style.opacity = "0.6";
    setMsg(islandStory[currentLevel].fail, "#D63031");
    document.getElementById("restartWrap").style.display = "block";
  },420);
}

function lockBoard(){
  gameOver = true;
  var children = document.getElementById("grid").children;
  for(var i=0;i<children.length;i++){ if(children[i].tagName==="BUTTON") children[i].disabled = true; }
}

function burstAtCell(idx){
  var grid = document.getElementById("grid");
  var gridRect = grid.getBoundingClientRect();
  var btnRect = cellRectFor(Math.floor(idx/cols), idx%cols);
  var cx = btnRect.left-gridRect.left+btnRect.width/2, cy = btnRect.top-gridRect.top+btnRect.height/2;
  var icons = ["⭐","✨","🌈","🎉"];
  for(var i=0;i<9;i++){
    (function(i){
      var p = document.createElement("span");
      p.innerHTML = icons[i%icons.length];
      p.style.cssText = "position:absolute;font-size:22px;pointer-events:none;z-index:6;transition:transform 1.5s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 1.5s ease-in;opacity:1;left:"+cx+"px;top:"+cy+"px;";
      grid.appendChild(p);
      var angle = (Math.PI*2*i)/9, dist = 60+Math.random()*30;
      requestAnimationFrame(function(){ p.style.transform = "translate("+(Math.cos(angle)*dist)+"px,"+(Math.sin(angle)*dist-40)+"px) rotate("+(Math.random()*180-90)+"deg)"; p.style.opacity = "0"; });
      setTimeout(function(){ p.remove(); },1550);
    })(i);
  }
}

function handleTap(n,idx){
  if(gameOver) return;
  if(cellState[idx] !== "bubble") return;
  var key = Math.floor(idx/cols)+","+(idx%cols);
  if(n===target && pathSet[key] !== undefined){
    cellState[idx] = "path"; correctCount++;
    heroPathIndex = target-levelStart;
    var reachedEnd = target===levelEnd;
    if(!reachedEnd) positionHeroAtCell(pathCells[heroPathIndex], true, false);
    if(reachedEnd){
      updateCells(); lockBoard();
      setTimeout(function(){
        setMsg("Hooray! You reached " + islands[currentLevel].name + "! 🎉", "#00B894");
        celebrateHero(idx); burstAtCell(idx);
        document.getElementById("winItem").textContent = islandStory[currentLevel].prize;
        document.getElementById("winItem").style.display = "block";
        if(currentLevel === unlockedUpTo && unlockedUpTo < islands.length){
          unlockedUpTo++;
          glowIdx = unlockedUpTo < islands.length ? unlockedUpTo : -1;
        } else {
          glowIdx = -1;
        }
        document.getElementById("winWrap").style.display = "flex";
        document.getElementById("nextBtn").style.display = currentLevel < islands.length-1 ? "inline-flex" : "none";
        document.getElementById("finishBtn").style.display = currentLevel === islands.length-1 ? "inline-flex" : "none";
      },100);
      return;
    } else if(correctCount % 5 === 0){ setMsg("Awesome! Keep going! ⭐", "#00B894"); burstAtCell(idx); }
    else setMsg("Yay! Found "+n+"! ⭐", "#00B894");
    target++; updateCells();
  } else {
    var btn = document.getElementById("grid").children[idx];
    btn.classList.add("shake");
    setTimeout(function(){ btn.classList.remove("shake"); }, 300);

    cellState[idx] = "hole"; lives--; renderLives(); updateCells();
    if(lives<=0){ lockBoard(); fallIntoHole(idx); }
    else {
      setMsg(islandStory[currentLevel].dangerName + "! Look for number "+target+"! 🔍", "#D63031");
      (function(idx){ setTimeout(function(){ cellState[idx]="bubble"; updateCells(); },900); })(idx);
    }
  }
}

function updateCells(){
  var grid = document.getElementById("grid");
  for(var idx=0; idx<cellNums.length; idx++){
    (function(n, idx){
      var btn = grid.children[idx];
      var info = cellContent(idx,n,cellState[idx]);
      btn.innerHTML = info.html; btn.style.background = info.bg; btn.style.borderRadius = info.radius;
      if(cellState[idx]==="bubble" && !gameOver){ btn.disabled = false; btn.onclick = function(){ handleTap(n,idx); }; }
      else btn.disabled = true;
    })(cellNums[idx], idx);
  }
}
