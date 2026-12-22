// UI wiring, navigation, replay controls, and parent testing unlock.

document.getElementById("startBtn").addEventListener("click", function(){
  document.getElementById("introView").style.display = "none";
  renderMap();
});

document.getElementById("beginLevelBtn").addEventListener("click", function(){
  document.getElementById("beginWrap").style.display = "none";
  document.getElementById("playArea").style.display = "block";
  document.getElementById("levelView").classList.add("playing");
  setMsg("Tap " + levelStart + " to start!");
  renderGrid();
});
document.getElementById("restartBtn").addEventListener("click", function(){ setupLevel(); renderLives(); renderGrid(); setMsg("Tap " + levelStart + " to start!"); });
document.getElementById("retryBtn").addEventListener("click", function(){ setupLevel(); renderLives(); renderGrid(); setMsg("Tap " + levelStart + " to start!"); });
document.getElementById("nextBtn").addEventListener("click", function(){
  var from = currentLevel;
  var to = Math.min(currentLevel + 1, islands.length - 1);
  renderMap(from, to);
});
document.getElementById("finishBtn").addEventListener("click", function(){
  document.getElementById("levelView").style.display = "none";
  document.getElementById("outroView").style.display = "block";
});
document.getElementById("playAgainBtn").addEventListener("click", function(){
  document.getElementById("outroView").style.display = "none";
  currentLevel = 0;
  glowIdx = -1;
  renderMap();
});
document.getElementById("backBtn").addEventListener("click", function(){ renderMap(); });

function openParentModal(){
  document.getElementById("parentModalError").textContent = "";
  document.getElementById("parentPasswordInput").value = "";
  document.getElementById("parentModalOverlay").style.display = "flex";
  setTimeout(function(){ document.getElementById("parentPasswordInput").focus(); }, 50);
}

function closeParentModal(){
  document.getElementById("parentModalOverlay").style.display = "none";
}

function attemptParentUnlock(){
  var entered = document.getElementById("parentPasswordInput").value;
  if(entered === PARENT_PASSWORD){
    unlockedUpTo = islands.length - 1;
    glowIdx = -1;
    closeParentModal();
    renderMap();
  } else {
    document.getElementById("parentModalError").textContent = "Incorrect password, try again.";
    document.getElementById("parentPasswordInput").value = "";
    document.getElementById("parentPasswordInput").focus();
  }
}

document.getElementById("parentModalCancelBtn").addEventListener("click", closeParentModal);
document.getElementById("parentModalUnlockBtn").addEventListener("click", attemptParentUnlock);
document.getElementById("parentModalOverlay").addEventListener("click", function(e){
  if(e.target.id === "parentModalOverlay") closeParentModal();
});
document.getElementById("parentPasswordInput").addEventListener("keydown", function(e){
  if(e.key === "Enter") attemptParentUnlock();
});
