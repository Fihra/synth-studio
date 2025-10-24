let mainCanvas;
const playButton = document.getElementById("play-button");

Tone.Transport.bpm.value = 160;

let isAudioPlaying = false;

let FMinor7 = ["F4", "Ab4", "C5", "Eb5"];
let Db7 = ["Db4", "F4", "Ab4", "C5"];

let chordProgression = [
  ["0:0:0", FMinor7],
  ["0:1:2", FMinor7],
  ["0:2:0", FMinor7],
  ["0:3:0", FMinor7],
  ["1:0:0", FMinor7],
  ["1:1:2", FMinor7],
  ["1:2:0", FMinor7],
  ["1:3:0", FMinor7],
  ["2:0:0", Db7],
  ["2:1:2", Db7],
  ["2:2:0", Db7],
  ["2:3:0", Db7],
  ["3:0:0", Db7],
  ["3:1:2", Db7],
  ["3:2:0", Db7],
  ["3:3:0", Db7],
]

let melody = ["F3", "Ab3", "C4", "G3", "Bb3", "C4", "Eb4", "C4", "Ab4"];

let bassline = ["F2", null, null, "F2", null,  null, "F2", "C2", "F2", null, null, "F2", null,  null, "F2", "C2", "Db2", null, null, "Db2", null,  null, "Db2", "Ab2", "Db2", null, null, "Db2", null,  null, "Db2", "Ab2"];

let synth = new Tone.PolySynth({
  envelope: {
      attack: 0.5,
      decay: 0.2,
      sustain: 0.7,
      release: 0.1
  }
}).toDestination();

let melodicSynth = new Tone.Synth({
  envelope: {
    attack: 0.02,
    decay: 0.5,
    sustain: 0.8,
    release: 1.0
  }
}).toDestination();

let kick = new Tone.MembraneSynth().toDestination();
let bassSynth = new Tone.FMSynth({
  envelope:{
    attack: 0.02,
    decay: 0.5,
    sustain: 0.5,
    release: 0.2
  }
}).toDestination();

const filter = new Tone.Filter(500, "lowpass").toDestination();

kick.connect(filter);


const part = new Tone.Part((time, chord) => {
  synth.triggerAttack(chord, time);
  // Release after two measures for long attack
  synth.triggerRelease(chord, time + Tone.Time("8n"));
  // synth.triggerAttackRelease(chord, "8n", time);
}, chordProgression).start();

part.loop = true;
part.loopStart = "0:0:0"; // Start from the beginning
part.loopEnd = "4:0:0"; // Loop every 4 measures

const kickPart = new Tone.Loop((time) => {
  kick.triggerAttackRelease("C2", "8n", time);
}, "4n").start();

const bassPart = new Tone.Sequence((time, note) => {
  console.log(note);
  bassSynth.triggerAttackRelease(note, "8n", time);
}, bassline, "8n").start();

const freeverb = new Tone.Freeverb({
    roomSize: 0.5,
    dampening: 1000,
}).toDestination();


const vibrato = new Tone.Vibrato({
  frequency: 5,
  depth: 0.1,
}).toDestination();

// synth.connect(filter);
// synth.chain(vibrato, freeverb);
// bassSynth.connect(filter);

// Map values between a range
// function map(value, inMin, inMax, outMin, outMax) {
//     return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
// }

// function clamp(value, min, max) {
//   return Math.min(Math.max(value, min), max);
// }

playButton.addEventListener("click", () => {

    if(!isAudioPlaying){
        isAudioPlaying = true;
        console.log("start audio");
        playButton.innerText = "Stop";

        synth.volume.value = -16;
        bassSynth.volume.value = 0;
        
        // Make sure our part is properly started
        part.stop(); // Stop first to ensure clean state
        kickPart.stop();
        bassPart.stop();

        part.start(0); // Start from beginning
        kickPart.start(0);
        bassPart.start(0);
        
        // Start the transport
        Tone.Transport.start();
    } else {
        isAudioPlaying = false;
        playButton.innerText = "Play";
        console.log("stop audio");
        Tone.Transport.stop();
        part.stop();
        kickPart.stop();
        bassPart.stop();

        // Release any hanging notes
        synth.releaseAll();
        kick.releaseAll();
        bassSynth.releaseAll();
    }
})

window.addEventListener("mousemove", (event) => {
    // const mouseX = event.clientX;
    // const mouseY = event.clientY;
    // console.log(`Mouse X: ${mouseX}, Mouse Y: ${mouseY}`);

    // const lowPassMe = map(mouseX, 0, window.innerWidth, 0, 10000);

    // const vibratoDepth = map(mouseX, 0, window.innerWidth, 0, 0.5);
    // const vibratoFrequency = map(mouseX, 0, window.innerWidth, 0.1, 8);
    // vibrato.depth.value = vibratoDepth;
    // vibrato.frequency.value = vibratoFrequency;

    // const freeverbRoomSize = map(mouseY,0, window.innerHeight, 0, 1);
    // const freeverbDampening = map(mouseY,0, window.innerHeight, 200, 3000);
    // freeverb.roomSize.value = freeverbRoomSize;
    // freeverb.roomSize.rampTo( freeverbRoomSize, 0.1, 1);

    // const tempoTime = map(mouseX, 0, window.innerWidth, 50, 300);
    // console.log(tempoTime);
    // Tone.Transport.bpm.rampTo(tempoTime, 0.3);
    
    // freeverb.dampening.value = freeverbDampening;
    // freeverb.dampening.rampTo( freeverbDampening, 0.1, 1);
    



        //     distortGain.gain.rampTo(0, 0.1, Tone.now(), () => {
        //     distortGain.disconnect(Tone.Destination);
        // });

    // filter.frequency.rampTo(lowPassMe, 1);
    // filter.frequency.value = lowPassMe;

    // filter.frequency.rampTo(mouseY, 10);

    // synth.volume.rampTo(mouseX / 10 - 30, 0.1);
    // bassSynth.volume.rampTo(mouseX / 10 - 30, 0.1);

})

function setup(){
  mainCanvas = createCanvas(600, 400);
  // mainCanvas.mouseClicked(canvasClick);
  background(200);
}

function draw(){
  // if(mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height){
  //   console.log(mouseX, mouseY);
  // }

}

let currentNote = -1;

// function canvasClick() {
//   console.log(currentNote % 8);
//   melodicSynth.triggerAttackRelease(melody[currentNote % melody.length], "8n", "4n");

// }

function mousePressed(){
  currentNote++;
  melodicSynth.triggerAttack(melody[currentNote % melody.length]);
}

function mouseReleased(){
  melodicSynth.triggerRelease();
}

// const sequence = new Tone.Sequence((time, note) => {
//     synth.triggerAttackRelease(note, "8n", time)
// }, melody, "8n"
// );
// sequence.start(0);

// const sequence = new Tone.Sequence((time, note) => {
//     synth.triggerAttackRelease(note, "8n", time)
// }, melody, "8n"
// );
// sequence.start(0);


// const melodyPart = new Tone.Sequence((time, note) => {
//   synth.triggerAttackRelease(note, "8n", time);
// }, melody).start(0); // Start at the beginning of the transport

// const bassPart = new Tone.Sequence((time, note) => {
//   bassSynth.triggerAttackRelease(note, "8n", time);
// }, bass).start(0);

// melodyPart.loop = true;
// bassPart.loop = true;

// sequence.loop = true;


