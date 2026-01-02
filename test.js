const express = require('express');
const { Server } = require("socket.io");
const Tone = require("tone");
const MidiWriter = require('midi-writer-js');

console.log("OK:", !!express, !!Server, !!Tone, !!MidiWriter);
