import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// Tidemark Drydock / edit here, then run node drydock/build.mjs
// All distances are in world units. +x is the bow. Angles are in radians.
const shapes = new Map(), blocks = new Map(), files = new Map()
const {cos, sin, PI, atan2, hypot, abs} = Math
const round = x => +x.toFixed(7)
const times = (n, fn) => Array.from({length:n}, (_, i) => fn(i))
const signs = [-1, 1]
const serial = x => JSON.stringify(x)
function check(ok, message) {
  if (!ok) throw new Error(message)
}
function shape(id, name, verts, ports = [[0,.5]]) {
  check(!shapes.has(id), 'Shape ID already used: '+id)
  shapes.set(id, {id, name, verts:verts.map(v=>v.map(round)), ports})
  return id
}
function beveled(x,y,c) {
  return [[x,y-c],[x,c-y],[x-c,-y],[c-x,-y],[-x,c-y],[-x,y-c],[c-x,y],[x-c,y]]
}
// Two rails ten units apart. A single socket goes at the midpoint.
function rail(edge, half) {
  return half <= 5 ? [[edge,.5]] : signs.map(s=>[edge, round(.5+s*2.5/half)])
}
function deck(id,name,x,y,c,gun=false,jet=false,slant=false) {
  return shape(id,name,beveled(x,y,c),[
    ...(gun ? [[0,.5,'LAUNCHER']] : rail(0,y-c)), ...rail(2,x-c),
    ...(jet ? [[4,.5,'THRUSTER_OUT']] : rail(4,y-c)), ...rail(6,x-c),
    ...(slant ? [1,3,5,7].map(k=>[k,.5]) : [])
  ])
}
const bridge = shape(9250,'Bridge girdle',[
  [12,8],[12,-8],[10.5,-10.5],[8,-12],[-8,-12],[-10.5,-10.5],
  [-12,-8],[-12,8],[-10.5,10.5],[-8,12],[8,12],[10.5,10.5]
], [0,3,6,9].flatMap(i=>rail(i,8)))
const slip = deck(9251,'Outboard cradle',12,12,4,true)
const dome = deck(9252,'Beacon ring',12,12,5.75,false,false,true)
const sill = deck(9253,'Short gantry',12,7,4)
const ribs = deck(9254,'Long gantry',12,7,2)
const boss = deck(9255,'Eight-way joint',7,7,4,false,false,true)
const bin = deck(9256,'Deck locker',7,7,3)
const jet = deck(9257,'Skiff jet',5,5,2,false,true)
const engine = deck(9258,'Tug jet',10,12,4,false,true)
const blade = shape(9259,'Cutwater',[[17,0],[10,-7],[-10,-7],[-17,0],[-10,7],[10,7]],
  [[0,.5],...rail(1,10),[2,.5],[3,.5],...rail(4,10),[5,.5]])
const swift = shape(9260,'Swift kite',[[5,1],[5,-1],[0,-3],[-5,-1],[-5,1],[0,3]],
  [[3,.5,'MISSILE']])
const oyster = shape(9261,'Oyster carapace',beveled(4,4,2.25),[[4,.5,'MISSILE']])
const link = deck(9262,'Short link',5,3,1)
const mill = deck(9263,'Kiln door',12,12,3)

// The dies below are only for shrouds. Unit bounds of -5..5 make size explicit.
const plate = shape(9270,'Chamfer',beveled(5,5,2))
const iris = shape(9271,'Polished lens',times(16,i=>[5*cos(i*PI/8),-5*sin(i*PI/8)]))
const gem = shape(9272,'Cut prism',[[5,0],[0,-5],[-5,0],[0,5]])
const vane = shape(9273,'Spar',[[5,0],[2,-5],[-2,-5],[-5,0],[-2,5],[2,5]])
const stripe = shape(9274,'Diagonal band',[[5,5],[3,-5],[-5,-5],[-3,5]])
const bead = shape(9275,'Pearl',beveled(5,5,3))
const tile = shape(9276,'Enamel tile',[[5,5],[5,-5],[-5,-5],[-5,5]])
const star = shape(9277,'Sail',[[5,0],[3,-3.5],[0,-5],[-3,-3.5],[-5,0],[-3,3.5],[0,5],[3,3.5]])

// The three digits are the two face indices and the stroke index.
// 0 is enamel, 1 the recess, 2 a luminous line. One z per appliqué.
function engrave(draw) {
  const art = []
  function put(shape,x,y,w,h,ink,a=0) {
    const [tri_color_id,tri_color1_id,line_color_id] = ink.split('').map(Number)
    art.push({shape, size:[w,h], offset:[round(x),round(y),round(.015+art.length*.002)],
              angle:round(a), tri_color_id, tri_color1_id, line_color_id})
  }
  function orbit(n,r,draw,shift=0) {
    for (let i=0;i<n;i++) {
      const a = i*2*PI/n+shift
      draw(r*cos(a),r*sin(a),a,i)
    }
  }
  function rim(x,y,w,h) {
    for(const sx of signs) for(const sy of signs)
      put(bead,x+sx*w,y+sy*h,.72,.72,'222')
  }
  draw(put,orbit,rim)
  return art
}
function base(shape, colors, draw) {
  const [fillColor,fillColor1,lineColor] = colors.split(' ').map(v=>'0x'+v)
  return {shape,scale:1,fillColor,fillColor1,lineColor,shroud:engrave(draw)}
}
function block(id, name, blurb, price, durability, density, stats, shape, colors, draw) {
  check(!blocks.has(id), 'Block ID already used: '+id)
  blocks.set(id,{name,blurb,group:89,points:price,durability,density,...stats,...base(shape,colors,draw)})
}
const gold = '836031 231f2a ffd66d'
const sea = '206062 0b1b28 6bf7d4'
const coral = '913e37 281725 ffab70'
const pearl = '4c6274 151f32 d5eeff'
const azure = '28568a 0c1933 79daff'
const lilac = '62547b 211937 e3b4ff'
const fire = {thrusterColor:'0xc0ffb557',thrusterColor1:'0x90e8f4ff'}

// A paired silhouette appears on each deck and on its free-flying companion.
function swiftLivery(p) {
  p(vane,0,0,9,1.65,'012')
  for (const s of signs) {
    p(vane,-.37,s*1.43,3.72,.64,'222',-s*.28)
    p(plate,-2.7,s*.67,1.65,.45,'000')
  }
  p(gem,1.35,0,3.1,.87,'222')
  p(tile,-3.98,0,.45,.81,'222')
}
function oysterLivery(p) {
  p(bead,0,0,6.7,6.7,'112')
  for(const s of signs) {
    p(vane,-.1,s*2.17,4.9,1.15,'022')
    p(gem,s*2.37,0,.9,2.7,'222')
  }
  p(iris,0,0,3.38,3.38,'002')
  p(gem,0,0,1.46,2.38,'222')
}
function drone(heavy) {
  // MISSILE is the rear coupling and supplies thrust on the launched unit.
  return {command:{}, lifetime:heavy?23:16,
    features:'COMMAND|THRUSTER|TORQUER|GENERATOR|CANNON|TURRET|NOCLIP_ALLY'+(heavy?'|SHIELD':''),
    density:.08, durability:heavy?.66:.44, points:heavy?9:4,
    powerCapacity:heavy?100:48, generatorCapacityPerSec:heavy?40:20,
    thrusterForce:heavy?4200:5600, torquerTorque:1800, turretSpeed:9, ...fire,
    cannon:{roundsPerSec:heavy?1.8:5, muzzleVel:heavy?980:1150, power:heavy?3:1,
      damage:heavy?13:4, range:heavy?520:420, color:heavy?'0xffffab70':'0xff6bf7d4'},
    ...(heavy?{shield:{strength:64,regen:8,delay:3,radius:10,
      color:'0x1eff8a4c',lineColor:'0x95ffab70',damagedColor:'0x60ff4d65'}}:{}),
    ...base(heavy?oyster:swift,heavy?coral:sea,heavy?oysterLivery:swiftLivery)}
}


block(19400,'Watch House','One broad window. Everyone takes a turn.',38,3,.2,{
  features:'COMMAND|GENERATOR|ASSEMBLER|TRACTOR|TORQUER',command:{faction:89},
  capacity:290,powerCapacity:450,generatorCapacityPerSec:95,tractorRange:640,torquerTorque:8700
},bridge,gold,(p,orbit,rim)=>{
  // A pilot wheel under a curved, five-pane lookout, with twin aft staircases.
  p(plate,0,0,21,20,'110')
  p(iris,-1.5,0,15,15,'002')
  p(iris,-1.5,0,12,12,'111')
  orbit(12,6.57,(x,y,a,i)=>p(tile,x-1.5,y,i%3?1:2,.37,'222',a))
  for(const s of signs) {
    p(vane,-1.5,0,11,2,'002',s*PI/4)
    p(plate,-7.5,7.5*s,5,3.6,'001')
    for(let i=0;i<3;i++) p(tile,-8.65+i*1.18,7.5*s,.48,2.16,'111',s*.17)
    p(stripe,3,8.6*s,6.6,1.28,'222')
  }
  p(gem,-1.5,0,10.6,7,'022')
  p(iris,-1.5,0,4.7,4.7,'112')
  p(gem,-1.5,0,2.58,2.58,'222')
  for(let i=-2;i<=2;i++) {
    const a=i*.3
    p(plate,10.6*cos(a)-1.5,10.6*sin(a),2.57,2.62,'022',a)
    p(tile,10.06*cos(a)-1.5,10.06*sin(a),.45,1.76,'111',a)
  }
  rim(0,0,9.78,9.78)
})
function slipArt(heavy) {
  return p=>{
    p(plate,0,0,22,21.5,'011')
    p(plate,0,0,21,13.5,'111')
    for(const s of signs) {
      // Paired deck lights frame the actual muzzle on the right.
      p(vane,0,8.3*s,20,3.35,'002')
      for(let i=0;i<5;i++)
        p(tile,-5.3+i*2.65,8.3*s,.88,1.37,i===4?'222':'111',s*.4)
      p(plate,-4.8,5.38*s,9.54,1.56,'000')
      p(plate,7.72,5.04*s,5.8,.91,'222',-s*.22)
      p(plate,-7.87,2.2*s,2.31,3.5,'002')
      for(let i=0;i<3;i++) p(tile,6.21+i*1.74,1.09*s,2.18,.43,'222',-s*.64)
    }
    p(iris,-1.2,0,11,11,'110')
    p(iris,-1.2,0,9.5,9.5,'010')
    const paint = heavy ? oysterLivery : swiftLivery
    paint((die,x,y,...rest)=>p(die,x-1.2,y,...rest))
  }
}
block(19401,'Swift Slip','Green chevrons point out to open water.',130,2.1,.17,{
  features:'LAUNCHER',replicateBlock:drone(false),replicateTime:5,launcherPower:70,launcherOutSpeed:245
},slip,sea,slipArt(false))
block(19402,'Oyster Slip','The orange shell has its own umbrella.',170,2.4,.21,{
  features:'LAUNCHER',replicateBlock:drone(true),replicateTime:8,launcherPower:105,launcherOutSpeed:160
},slip,coral,slipArt(true))

block(19403,'Breakwater','The last blue ring before the rocks.',107,1.8,.19,{
  features:'SHIELD',shield:{strength:790,regen:245,delay:5,radius:108,
  color:'0x1779daff',lineColor:'0xb479daff',damagedColor:'0x58ff7a50'}
},dome,azure,(p,orbit)=>{
  p(iris,0,0,22,22,'112')
  p(iris,0,0,19.8,19.8,'000')
  orbit(12,8.49,(x,y,a,i)=>{
    p(vane,x,y,4.48,2.52,'111',a+.36)
    p(plate,x,y,3.06,.86,i%3?'000':'222',a+.36)
  })
  p(iris,0,0,13.33,13.33,'112')
  p(iris,0,0,11.65,11.65,'002')
  orbit(6,3.89,(x,y,a)=>p(star,x,y,3.48,1.44,'222',a+.17))
  p(bead,0,0,5.77,5.77,'112')
  p(iris,0,0,3.68,3.68,'222')
})

block(19404,'Copper Still','Six hot coils. Leave the hatch shut.',21,1.45,.18,{
  features:'GENERATOR',powerCapacity:570,generatorCapacityPerSec:145
},sill,coral,(p,orbit,rim)=>{
  p(plate,0,0,21.5,11.3,'111')
  for(const s of signs) {
    p(plate,8.88*s,0,2.49,6.66,'002')
    p(tile,9.26*s,0,.69,4.95,'222')
    p(tile,0,s*4.76,13.45,.67,'000')
    for(let i=0;i<3;i++) {
      const x=s*(1.12+2.23*i)
      p(plate,x,0,1.81,8.09,'002')
      p(tile,x,1,.61,4.53,'222')
      p(tile,x,-2.32,.92,.68,'111')
    }
  }
  rim(0,0,7.42,4.89)
})
block(19405,'Lock Beam','Every other brace hides a spare key.',9,3.85,.24,{
  capacity:330
},ribs,pearl,(p,orbit,rim)=>{
  p(plate,0,0,22,11.3,'111')
  for (const s of signs) {
    p(tile,0,4.74*s,20,.78,'002')
    p(stripe,9*s,0,2.64,8.74,'000')
    p(plate,4.17*s,0,7.16,6.66,'000')
    for(const dir of signs)
      p(tile,4.17*s,0,9.57,.71,dir>0?'111':'222',dir*.76)
    p(bead,4.17*s,0,2.7,2.7,'112')
  }
  p(plate,0,0,1.48,8.67,'002')
  rim(0,0,9.63,4.71)
})
block(19406,'Salvage Reel','Take the loose change at speed.',13,1.58,.18,{
  features:'TRACTOR',tractorRange:1420,capacity:125
},sill,sea,(p,orbit)=>{
  p(plate,0,0,21.83,10.99,'111')
  for (const s of signs) {
    p(plate,6.25*s,0,1.21,8,'002')
    for(let i=0;i<3;i++)
      p(tile,8.83*s,(i-1)*2.07,2.95,.61,i===1?'222':'000')
    p(vane,0,4.72*s,13.89,1.42,'000')
  }
  p(iris,0,0,10.36,10.36,'002')
  p(iris,0,0,8.35,8.35,'111')
  orbit(5,2.78,(x,y,a)=>p(star,x,y,2.39,1.48,'222',a+.52))
  p(iris,0,0,3.72,3.72,'002')
  p(gem,0,0,2.19,2.19,'222')
})

block(19407,'Bonded Locker','Three seals. Technically this is still customs.',5,2.08,.2,{
  capacity:285
},bin,pearl,(p,orbit,rim)=>{
  p(plate,0,0,11.7,11.7,'111')
  for(let i=-2;i<=2;i++) p(plate,1.79*i,0,1.36,9.65,'000')
  for(const s of signs) p(tile,0,3.31*s,10.7,.68,'222')
  p(plate,0,0,6.46,3.13,'112')
  for(let i=-1;i<=1;i++) p(tile,1.62*i,0,.81,1.67,'222',.25)
  rim(0,0,4.41,4.41)
})
block(19408,'Chime','Short-range automatic cover for a busy pilot.',28,1.23,.14,{
  features:'CANNON|TURRET|AUTOFIRE',turretSpeed:10,
  cannon:{roundsPerSec:5,muzzleVel:1180,power:2,damage:9,range:760,
    color:'0xffffd66d',explosive:'PROXIMITY',explodeRadius:17}
},boss,gold,(p,orbit)=>{
  // Leave a dark seat under the moving turret and a high-contrast scalloped rim.
  p(bead,0,0,12,12,'111')
  orbit(8,5.12,(x,y,a,i)=>p(vane,x,y,2.7,1.21,i%2?'002':'222',a+PI/2))
  p(iris,0,0,8.22,8.22,'002')
  p(iris,0,0,6.23,6.23,'111')
})
block(19409,'Night Cell','A long reserve for a short crossing.',11,1.42,.16,{
  features:'GENERATOR',powerCapacity:735,generatorCapacityPerSec:31
},bin,lilac,(p,orbit)=>{
  p(plate,0,0,11.7,11.7,'111')
  for (const s of signs) {
    p(plate,s*4.5,0,1.15,6.94,'002')
    p(tile,0,s*4.88,5.03,.58,'222')
  }
  for(let i=-1;i<=1;i++) {
    p(stripe,0,i*2.56,6.79,1.91,'002')
    p(tile,-1.43,i*2.56,1.86,.56,'222')
  }
})
function furnace(p,x,y) {
  p(plate,x,y,8.9,6.55,'111')
  for (const s of signs) {
    p(vane,x+.21,y+2.74*s,7.74,1.51,'002',s*.1)
    p(tile,x+.7,y+1.1*s,4.84,.54,'222')
  }
  p(plate,x+2.93,y,1.65,3.91,'002')
  p(plate,x-2.22,y,1.48,3.1,'000')
  p(tile,x-4.12,y,.69,4.17,'222')
}
block(19410,'Eddy Jet','A short kick off the quay.',5,1.54,.18,{
  features:'THRUSTER|TORQUER',thrusterForce:69200,torquerTorque:920,...fire
},jet,coral,p=>furnace(p,0,0))
block(19411,'Bollard Drive','Two heaters, one nozzle, a stubborn tug.',17,1.8,.2,{
  features:'THRUSTER|TORQUER',thrusterForce:172000,torquerTorque:3100,...fire
},engine,coral,(p,orbit,rim)=>{
  p(plate,0,0,17,21,'111')
  for (const s of signs) {
    furnace(p,1.42,5*s)
    p(plate,6.99,5*s,1.44,6.93,'002')
    p(vane,-4.96,3.36*s,7.65,1.96,'002',s*.63)
    p(tile,-6.37,1.82*s,4.68,.56,'222',s*.63)
    p(tile,0,9.76*s,10.54,.57,'222')
  }
  p(plate,-8.11,0,2.1,7.5,'002')
  p(tile,-9.2,0,.7,5.4,'222')
  p(plate,2.4,0,10,1.86,'002')
  rim(0,0,5.14,9.78)
})
block(19412,'Rib Yard','A hull starts with two ribs and a straight line.',62,2.9,.24,{
  features:'FACTORY|TRACTOR',tractorRange:590
},mill,lilac,(p,orbit,rim)=>{
  p(plate,0,0,21,21,'111')
  for(const s of signs) {
    p(tile,0,8.8*s,17,1.53,'002')
    p(tile,8.79*s,0,1.39,15.8,'000')
    for(let i=-2;i<=2;i++) {
      p(vane,i*3,4.32*s,1.65,7.44,'002',i*s*.13)
      p(tile,i*3,8.73*s,.65,1.15,'111',.3)
    }
  }
  p(vane,0,0,19.54,3.1,'002')
  p(bead,0,0,6.72,6.72,'112')
  p(gem,0,0,4.46,4.46,'222')
  rim(0,0,8.79,8.79)
})
block(19413,'Cutwater','Four sloping sockets turn the deck through 45 degrees.',10,4.2,.25,
  {},blade,gold,(p,orbit,rim)=>{
    p(vane,0,0,31.5,11.66,'111')
    for(const s of signs) {
      p(gem,9.9*s,0,9.32,6.75,'002')
      p(gem,10.8*s,0,4.41,2.39,'222')
      p(vane,0,5.33*s,19.9,1.15,'111')
      for(let i=0;i<3;i++)
        p(stripe,(i*1.5+2.84)*s,0,1.09,4.94,'000')
    }
    p(gem,0,0,4.8,7.68,'002')
    p(gem,0,0,2.6,4.48,'222')
  })
block(19414,'Fishplate','Six units of clearance on a crowded deck.',2,3.25,.2,
  {},link,pearl,p=>{
    p(plate,0,0,8.52,4.15,'111')
    p(tile,0,0,6.83,.74,'222')
    for(const s of signs) p(plate,s*2.74,0,1.56,3.38,'002')
  })


// Mounts use radians. Trials are opt-in, with the command first in every file.
const rigs = new Map()
function finch(carrier,top,bottom) {
  const mounts = [[19400,0,0],[19411,-22,0],[carrier,24,0]]
  for(const s of signs) {
    mounts.push([s>0?top:bottom,0,19*s], [19410,-17,19*s], [19408,19,19*s],
                [19410,-5,31*s,-s*PI/2], [19410,31,19*s,PI])
  }
  return mounts
}
rigs.set('Wake Finch',finch(19401,19405,19405))
rigs.set('Toll Finch',finch(19402,19404,19406))
const tender = [[19400,0,0],[19411,-22,0],[19403,24,0],[19412,48,0],[19413,67,0,PI/2]]
for(const s of signs) {
  tender.push([19404,0,19*s],[19405,0,33*s],[19410,-17,19*s],
              [19407,-19,33*s],[19410,-31,33*s],[s>0?19401:19402,0,52*s],
              [19408,-19,57*s],[19410,-5,69*s,-s*PI/2],[19414,53,15*s],
              [19406,48,25*s],[19407,19,19*s],[19409,19,33*s],[19410,79,5*s,PI],
              [19408,70.5+7/Math.SQRT2,s*(13.5+7/Math.SQRT2),s*PI/4])
}
rigs.set('Pearl Diver',tender)
for(const [name,rig] of rigs)
  rigs.set(name,rig.map(([id,x,y,a=0])=>[id,round(x),round(y),round(a)]))

function move([x,y],tx,ty,a=0) {
  return [tx+x*cos(a)-y*sin(a),ty+x*sin(a)+y*cos(a)]
}
function mesh(shape,x,y,a=0,w=10,h=10) {
  return shapes.get(shape).verts.map(([u,v])=>move([u*w/10,v*h/10],x,y,a))
}
function layerVerts({shape,size:[w,h],offset:[x,y],angle}) {
  return mesh(shape,x,y,angle,w,h)
}
// The outward normal of a clockwise edge points to its left.
function normal(poly,i) {
  const [x,y] = poly[i], [u,v] = poly[(i+1)%poly.length]
  const length = hypot(u-x,v-y)
  return [(y-v)/length,(u-x)/length]
}
function gap(poly,i,[x,y]) {
  const [nx,ny] = normal(poly,i)
  return nx*(x-poly[i][0])+ny*(y-poly[i][1])
}
function disjoint(a,b) {
  return a.some((_,i)=>b.every(pt=>gap(a,i,pt)>-1e-5))
}
function fitted(shape,x=0,y=0,a=0) {
  const hull = mesh(shape,x,y,a)
  const ports = shapes.get(shape).ports.map(([i,t,kind='NORMAL'])=>{
    const [x,y] = hull[i], [u,v] = hull[(i+1)%hull.length], [nx,ny] = normal(hull,i)
    return {x:x+t*(u-x), y:y+t*(v-y), nx,ny,kind}
  })
  return {hull,ports}
}
function verifyShape({id,ports,verts}) {
  check(id>=9250 && id<=9299 && verts.length>=3 && ports.length>0,'Bad shape '+id)
  verts.forEach((_,i)=>{
    for(const [j,pt] of verts.entries()) if(j!==i && j!==(i+1)%verts.length)
      check(gap(verts,i,pt)<-1e-5,'Concave or reversed '+id)
  })
  for(const [i,t,kind] of ports) {
    check(Number.isInteger(i) && i>=0 && i<verts.length && t>0 && t<1,'Off-edge port '+id)
    check([undefined,'THRUSTER_OUT','LAUNCHER','MISSILE'].includes(kind),'Port kind '+id)
    check(ports.filter(([e,u])=>e===i&&t===u).length===1,'Duplicate port '+id)
  }
}
const used = new Set()
function verifyBlock(id,b,flying=false) {
  const tag = id+(flying?' payload':'')
  const {hull,ports} = fitted(b.shape)
  used.add(b.shape)
  check(b.scale===1 && b.points>0 && b.density>0 && b.durability>0,'Bad body '+tag)
  check(flying ? !b.group && b.lifetime>0 : b.group===89 && id>=19400 && id<=19449,'Bad group '+tag)
  const flags = (b.features||'').split('|')
  for(const [feature,key] of [['SHIELD','shield'],['LAUNCHER','replicateBlock'],
    ['COMMAND','command'],['CANNON','cannon'],['THRUSTER','thrusterForce'],
    ['GENERATOR','generatorCapacityPerSec'],['TRACTOR','tractorRange'],['TORQUER','torquerTorque']])
    check(flags.includes(feature)===Boolean(b[key]),'Missing field '+key+' at '+tag)
  const count = kind=>ports.filter(p=>p.kind===kind).length
  check(count('LAUNCHER')===Number(flags.includes('LAUNCHER')) &&
        count('THRUSTER_OUT')===Number(!flying&&flags.includes('THRUSTER')) &&
        count('MISSILE')===Number(flying) && (flying || count('NORMAL')>0),'Wrong ports '+tag)
  for (const [j,s] of b.shroud.entries()) {
    used.add(s.shape)
    check(s.size.every(n=>n>0) && [s.tri_color_id,s.tri_color1_id,s.line_color_id].every(n=>[0,1,2].includes(n)),
      'Shroud dimensions or palette '+tag)
    check(!j || s.offset[2]>b.shroud[j-1].offset[2],'Unordered z '+tag)
    for(const pt of layerVerts(s)) for(const i of hull.keys())
      check(gap(hull,i,pt)<=1e-5,'Art outside hull '+tag+' layer '+j+' at '+serial(pt))
  }
  if(b.replicateBlock) verifyBlock(id,b.replicateBlock,true)
}


function verifyRig(name, rig) {
  check(blocks.get(rig[0][0]).command && rig.filter(([id])=>blocks.get(id).command).length===1,
    'Need one command first: '+name)
  const parts = rig.map(([id,x,y,a])=>fitted(blocks.get(id).shape,x,y,a))
  const edges = parts.map(()=>new Set())
  let mates=0
  for (const [i,left] of parts.entries()) {
    for (let j=i+1;j<parts.length;j++) {
      const right=parts[j]
      check(disjoint(left.hull,right.hull)||disjoint(right.hull,left.hull),name+' overlap '+i+' / '+j)
      for(const a of left.ports) for(const b of right.ports)
        if(a.kind==='NORMAL' && b.kind==='NORMAL' && hypot(a.x-b.x,a.y-b.y)<1e-5 &&
           hypot(a.nx+b.nx,a.ny+b.ny)<1e-5) {
          edges[i].add(j)
          edges[j].add(i)
          mates++
        }
    }
    for (const p of left.ports.filter(p=>p.kind!=='NORMAL')) {
      const spawned = blocks.get(rig[i][0]).replicateBlock
      // Half-width of the drone plus clearance, or a two-unit thrust lane.
      const r = spawned ? Math.max(...shapes.get(spawned.shape).verts.map(v=>abs(v[1])))+.5 : 1
      const lane = [[0,r],[200,r],[200,-r],[0,-r]].map(pt=>move(pt,p.x,p.y,atan2(p.ny,p.nx)))
      for(const [j,other] of parts.entries()) if(j!==i)
        check(disjoint(lane,other.hull)||disjoint(other.hull,lane),name+' obstruction '+i+' -> '+j)
    }
  }
  const seen = new Set([0])
  for(const i of seen) for(const j of edges[i]) seen.add(j)
  check(seen.size===parts.length,name+' disconnected: '+parts.map((_,i)=>i).filter(i=>!seen.has(i)))
  return {mounts:rig.length,mates,points:rig.reduce((n,[id])=>n+blocks.get(id).points,0)}
}

// Living Galaxy 44b441c uses two sockets at +/-5 on 24-wide faces.
// Exercise a new deck against those published coordinates in all four rotations.
function testGuildFit() {
  for(const [id,half] of [[19400,12],[19401,12],[19402,12],[19403,12],[19404,7],
    [19405,7],[19406,7],[19412,12],[19413,7]]) {
    for(const a of [0,PI/2,PI,3*PI/2]) {
      const [x,y] = move([0,12+half],0,0,a)
      const {ports,hull} = fitted(blocks.get(id).shape,x,y,a)
      for (const s of signs) {
        const [u,v] = move([s*5,12],0,0,a)
        check(ports.some(p=>p.kind==='NORMAL' && hypot(p.x-u,p.y-v)<1e-5 &&
          hypot(p.nx-sin(a),p.ny+cos(a))<1e-5),'Guild socket mismatch '+id)
      }
      check(hull.every(pt=>move(pt,0,0,-a)[1]>=12-1e-5),'Guild hull intrusion '+id)
    }
  }
}
for(const s of shapes.values()) verifyShape(s)
for(const [id,b] of blocks) verifyBlock(id,b)
check(used.size===shapes.size,'Unused die or hull')
testGuildFit()
const flown = new Set([...rigs.values()].flatMap(rig=>rig.map(v=>v[0])))
check([...blocks.keys()].every(id=>flown.has(id)),'Missing trial block')
const trials = [...rigs].map(([name,rig])=>({name,...verifyRig(name,rig)}))

function lua(value, key='') {
  if(Array.isArray(value)) return '{'+value.map(v=>lua(v)).join(', ')+'}'
  if(typeof value==='object') return '{'+fields(value,', ')+'}'
  if(typeof value==='number') {
    check(Number.isFinite(value),'Invalid number '+key)
    return String(round(value))
  }
  if(key==='features' || key==='explosive' || /^0x[0-9a-f]{6}([0-9a-f]{2})?$/.test(value)
     || ['THRUSTER_OUT','LAUNCHER','MISSILE'].includes(value)) return value
  check(typeof value==='string','Unsupported field '+key)
  return serial(value)
}
function fields(obj,sep) {
  return Object.entries(obj).map(([k,v])=>k+'='+lua(v,k)).join(sep)
}
function printBlock(id,{shroud,replicateBlock,...stats}) {
  let line = '  {'+(id?id+', ':'')+fields(stats,', ')
  if(replicateBlock) line += ',\n    replicateBlock='+printBlock(0,replicateBlock).trim().replace(/\n/g,'\n    ')
  return line+',\n    shroud={\n      '+shroud.map(v=>lua(v)).join(',\n      ')+'\n    }}'
}
const head = '-- Tidemark Drydock. Generated by drydock/build.mjs.\n'
const mod = 'Tidemark Drydock/'
files.set(mod+'blocks.lua',head+'{\n'+[...blocks].map(([id,b])=>printBlock(id,b)).join(',\n')+'\n}\n')
files.set(mod+'shapes.lua',head+'{\n'+[...shapes.values()].map(({id,name,verts,ports})=>
  '  {'+id+', { -- '+name+'\n    {verts='+lua(verts)+',\n     ports='+lua(ports)+'}\n  }}').join(',\n')+'\n}\n')
for(const [name,rig] of rigs) {
  const lines = rig.map(([id,x,y,a],i)=>
    '    {'+id+', '+lua([x,y])+', '+lua(a)+(i===0?', command={faction=89}':'')+'}')
  files.set('trials/ships/89_Tidemark '+name+'.lua',
    '{data={name="Tidemark '+name+'"},\n  blocks={\n'+lines.join(',\n')+'\n  }}\n')
}

const root = dirname(fileURLToPath(import.meta.url))
const verifying = process.argv.includes('--check')
for(const [relative,contents] of files) {
  const path = resolve(root,relative)
  if (verifying) {
    check(readFileSync(path,'utf8').replace(/\r\n/g,'\n')===contents,'Generated file differs: '+relative)
  } else {
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,contents)
  }
}
console.log((verifying?'Checked ':'Built ')+files.size+' files from '+blocks.size+' blocks and '+shapes.size+' shapes.')
console.table(trials)
