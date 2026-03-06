
function calcNether(){

let x = document.getElementById("overX").value
let z = document.getElementById("overZ").value

let nx = Math.floor(x/8)
let nz = Math.floor(z/8)

document.getElementById("netherResult").innerText =
"Nether coords: " + nx + " , " + nz
}



function calcOverworld(){

let x = document.getElementById("netherX").value
let z = document.getElementById("netherZ").value

let ox = x*8
let oz = z*8

document.getElementById("overResult").innerText =
"Overworld coords: " + ox + " , " + oz
}



function checkSlime(){

let seed = parseInt(document.getElementById("seed").value)
let x = parseInt(document.getElementById("chunkX").value)
let z = parseInt(document.getElementById("chunkZ").value)

let rand = (x * 4987142) ^ (z * 5947611) ^ seed

if((rand % 10) == 0)
{
document.getElementById("slimeResult").innerText =
"This is a slime chunk"
}
else
{
document.getElementById("slimeResult").innerText =
"Not a slime chunk"
}

}



function calcDur(){

let max = parseInt(document.getElementById("maxDur").value)
let cur = parseInt(document.getElementById("currentDur").value)

let percent = Math.floor((cur/max)*100)

document.getElementById("durResult").innerText =
percent + "% durability left"

}
