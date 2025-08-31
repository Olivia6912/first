var planet=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];


var info=["Mercury is the smallest planet in the Solar System and the closest to the Sun. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the Sun's planets.",
"Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the brightest natural object in Earth's night sky after the Moon, Venus can cast shadows and can be visible to the naked eye in broad daylight.",
 "Earth is the only known planet to support life, characterized by its unique atmosphere, presence of liquid water, and diverse ecosystems.", 
"Jupiter is the largest planet in our solar system, with a mass 2.5 times greater than all other planets combined.", 
 "Mars is also referred to as the “Red Planet” because it has high content of iron oxide which makes it appear reddish. However, gold, brown, tan, and green can also be seen on the surface as other minerals are also present.",
 "Saturn, known as the Jewel of the Solar System is famous for its stunning ring system and is the second-largest planet in our solar system.",
"Uranus is a unique ice giant known for its extreme tilt, cold temperatures, and fascinating discovery history.", 
   "Neptune is the eighth and farthest planet from the Sun, known for its striking blue color and its extreme weather", 
    "Pluto is classified as a dwarf planet and was once considered the ninth planet in our solar system until 2006"]
var circum=["  Mercury - 9,525 miles", "Venus - 23,629 miles", "Earth - 24,901 miles", "Mars - 13,256 miles", "Jupiter - 279,118 miles", "Saturn - 234,449 miles", "Uranus - 99,751 miles", "Neptune - 96,096 miles","Pluto-96,096 miles"]

var distance=["Mercury: 1,516 miles/2,440 km",
"Venus-3,761 miles/6,052 km",
"Earth-3,959 miles/6,371 km",
"Mars-2,460 miles/3,390 km",
"Jupiter-43,441 miles/69,911 km",
"Saturn: 36,184 miles/58,232 km",
"Uranus: 15,759 miles /25,362 km",
"Neptune: 15,299 miles/24,622 km",
  "Pluto:15,299 miles/24,622 km"           ]

function showdetails(i){
 console.log('hello');
  document.getElementById('Display').style.visibility='visible'
   document.getElementById('Display2').style.visibility='visible'
   document.getElementById('name').innerHTML=planet[i]
  document.getElementById('info').innerHTML=info[i]
  document.getElementById('circumference').innerHTML=circum[i]
  document.getElementById('distance').innerHTML=distance[i]
}
function hidedetails(){
   document.getElementById('Display').style.visibility='hidden'
   document.getElementById('Display2').style.visibility='hidden'
}