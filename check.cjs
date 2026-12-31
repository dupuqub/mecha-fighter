const vm=require('node:vm'),fs=require('fs')
const context=new Proxy({},{get:()=>()=>({addColorStop(){}})})
const els={}
const env={console,document:{getElementById:id=>els[id]??={style:{},getContext:()=>context}},localStorage:{getItem(){return null},setItem(){}},performance,requestAnimationFrame(){},innerWidth:1280,innerHeight:720,onkeydown:null,onkeyup:null,onblur:null}
vm.runInNewContext(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+ `
Math.random=(()=>{let seed=123;return ()=>((seed=seed*16807%2147483647)/2147483647)})()
draw()
for(let n=0;n<5;n++){
 start()
 for(let i=0;i<2401&&running;i++){if(i%120===0){keys={};keys[['KeyW','KeyD','KeyS','KeyA'][i/120%4]]=1}tick(1/60);if(i%120===0)draw()}
 console.log(kills,hp,save.loot.length,msg);sell()
}
buy(1);equip(0);console.log(stats())
if(!valid(stats())||bag.length!==1||save.cash<0)throw Error("shop")
start();boost();for(let k=0;k<12;k++)tick(1/60);if(Math.abs(hypot(px,pz)-5)>.01)throw Error("boost")
`,env)
