console.log("Tone loaded:", typeof Tone);
const socket = io();
const synth = new Tone.Sampler({
    urls: {
        A1: "A1.mp3",
        C4: "C4.mp3",
        E4: "E4.mp3"
    },
    baseUrl: "/soundfont/acoustic_grand_piano/"
}).toDestination();

function play(note){
    synth.triggerAttackRelease(note, "8n");
    socket.emit("note", note);
}

socket.on("note", note => {
    synth.triggerAttackRelease(note, "8n");
});
