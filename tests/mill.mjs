import test from "node:test"
import assert from "node:assert/strict"
import {report,loomIds,csv,modes} from "../src/data/mill.ts"

test("all loom and period filters preserve weighted counts and quantities",()=>{
 for(const days of [7,15]){
   const all=report(days)
   const parts=loomIds.map(id=>report(days,id))
   for(const key of ["supply","demand","inspected","failed","output","target","downtime"])
     assert.equal(all[key],parts.reduce((sum,r)=>sum+r[key],0))
   for(const loom of [0,...loomIds]){
     let prior=0
     for(let hours=16;hours<=24;hours++){
       const r=report(days,loom,hours)
       assert.ok(r.supply>prior)
       prior=r.supply
       assert.equal(r.causes.reduce((sum,c)=>sum+c.value,0),r.failed)
       assert.equal(r.shortages,r.data.reduce((sum,d)=>sum+Math.max(0,d.plan-d.capacity),0))
       assert.ok(r.attainment>0 && r.attainment<=100)
       for(const d of r.data) assert.equal(d.attainment.toFixed(1), (100*d.actual/d.target).toFixed(1))
       assert.ok(r.firstPass>0 && r.firstPass<=100)
       assert.ok(r.utilization<150)
       assert.equal(r.target,report(days,loom,20).supply)
       for(const mode of modes){
         const lines=csv(mode,r,loom,hours).split("\r\n").map(line=>line.split(","))
         assert.equal(lines.length,days+1)
         assert.ok(lines.every(line=>line.length===lines[0].length))
         assert.equal(lines.slice(1).reduce((s,row)=>s+Number(row[2]),0), mode==="Planning"?r.demand:mode==="Operations"?r.output:r.inspected)
       }
     }
   }
 }
})
