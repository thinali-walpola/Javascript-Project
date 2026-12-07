

console.log("---------------------- Build a Golf Score Translator ----------------------");
const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

function golfScore(score, str) {
  if(strokes == 1) {
    return names[0];
  }else if(strokes == 2){
    return names[1];
  }else if(strokes == -1){
    return names[2];
  }else if(strokes == "par"){
    return names[3];
  }else if(strokes == "par" && strokes ==1){
    return names[4];
  }else if(strokes == "par" && strokes == 2) {
    return names[5];
  }else if(strokes == "par" && strokes == 3) {
    return names[6];
  }
}
