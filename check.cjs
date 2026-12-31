const vm=require('node:vm'),fs=require('fs')
const context=new Proxy({},{get:()=>()=>({addColorStop(){}})})
const els={}
const env={console,document:{getElementById:id=>els[id]??={style:{},getContext:()=>context}},localStorage:{getItem(){return null},setItem(){}},performance,requestAnimationFrame(){},innerWidth:1280,innerHeight:720,onkeydown:null,onkeyup:null,onblur:null}
vm.runInNewContext(`
Math.random=(()=>{let seed=123;return ()=>((seed=seed*16807%2147483647)/2147483647)})()
`+fs.readFileSync("index.html","utf8").split("<script>")[1].split("</script>")[0]+`
draw()
for(let n=0;n<5;n++){
 start()
 for(let i=0;i<5500&&running;i++){if(i%120===0){keys={};keys[['KeyW','KeyD','KeyS','KeyA'][i/120%4]]=1}tick(1/60);if(i%120===0)draw()}
 if(save.round!==1||save.cleared.length)throw Error("unlock");if(running)throw Error("timeout");console.log(kills,hp,save.loot.length,msg);sell()
}
buy(1);equip(0);console.log(stats())
if(!valid(stats())||bag.length!==1||save.cash<0)throw Error("shop")
start();boost();for(let k=0;k<12;k++)tick(1/60);if(Math.abs(hypot(px,pz)-5)>.01)throw Error("boost")
keys={}
choose(2)
if(save.round!==1)throw Error("locked")
start();time=limit-.005;tick(.01)
if(running||save.cleared.length||!msg.startsWith("Extração"))throw Error("extraction")
for(let i=0;i<9;i++)gear[i]=part(i,3,i>=2&&i<=5?1:2)
if(!valid(stats()))throw Error("load")
for(let n=1;n<=3;n++){
 start()
 let length=hypot(world.x,world.z)
 joy=[world.x/length,world.z/length]
 for(let i=0;i<5500&&running;i++){
 if(hypot(px-world.x,pz-world.z)<9)joy=[(world.z-pz)/7+(world.x-px)*.01,(px-world.x)/7+(world.z-pz)*.01]
 tick(1/60)
 if(i%120===0)draw()
 }
 console.log(msg,hp,time)
 if(!save.cleared.includes(n)||save.round!==Math.min(3,n+1))throw Error("boss")
}
`,env)
