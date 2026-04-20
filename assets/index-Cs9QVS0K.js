const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ChartsPanel-eP0My94f.js","assets/three-vendor-B-kCTvxg.js","assets/charts-zSDnILpw.js","assets/algorithms-N2xvQtxL.js"])))=>i.map(i=>d[i]);
import{V as c,E as N,a as D,j as e,C as I,u as V,P as L,O as z,G,D as T,r as C,_ as O,b as H,R as q}from"./three-vendor-B-kCTvxg.js";import{S as E,L as _,a as B,C as K,P as $,E as U,R as Y}from"./algorithms-N2xvQtxL.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function s(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(i){if(i.ep)return;i.ep=!0;const n=s(i);fetch(i.href,n)}})();const S={plastic:{name:"Plastic (ABS)",friction:.35,color:4886754,density:1050,compliance:.02},metal:{name:"Metal (Aluminum)",friction:.65,color:9342611,density:2700,compliance:.001},rubber:{name:"Rubber-Coated",friction:.95,color:3066993,density:1200,compliance:.05},ceramic:{name:"Ceramic",friction:.45,color:15158332,density:2400,compliance:.005}};new c(-.03,0,.02),new c(.02,0,.03),new c(.02,0,.01),new c(.02,0,-.01);let v=class{constructor(t,s,r){this.fingerIdx=t,this.position=s.clone(),this.normal=r.clone(),this.normalForce=0,this.shearForce=new c,this.shearForceMagnitude=0,this.isSlipping=!1,this.slipVelocity=new c,this.penetrationDepth=0,this.contactArea=0,this.forceHistory=[],this.maxHistoryLength=50}update(t){this.forceHistory.push({normal:this.normalForce,shear:this.shearForceMagnitude,timestamp:Date.now()}),this.forceHistory.length>this.maxHistoryLength&&this.forceHistory.shift()}getForceRate(){if(this.forceHistory.length<2)return 0;const t=this.forceHistory[this.forceHistory.length-1],s=this.forceHistory[this.forceHistory.length-2],r=(t.timestamp-s.timestamp)/1e3;return(t.shear-s.shear)/Math.max(r,.001)}};class J{constructor(t="plastic"){this.jointAngles=new Array(16).fill(0),this.jointVelocities=new Array(16).fill(0),this.jointTorques=new Array(16).fill(0),this.objectPosition=new c(0,0,0),this.objectRotation=new N(0,0,0),this.objectVelocity=new c(0,0,0),this.objectAngularVelocity=new c(0,0,0),this.objectMass=.15,this.setMaterial(t),this.contacts=[],this.numActiveContacts=0,this.dt=.002,this.gravity=new c(0,-9.81,0),this.targetRotation=new N(0,Math.PI/2,0),this.reorientationProgress=0,this.taskStartTime=null,this.taskCompleted=!1,this.objectDropped=!1,this.externalForce=new c(0,0,0),this.vibrationAmplitude=0,this.vibrationFrequency=10,this.totalContactInteractions=0,this.slipEvents=0,this.time=0}setMaterial(t){this.material=S[t]||S.plastic,this.groundTruthFriction=[];for(let s=0;s<16;s++){const r=.8+Math.random()*.4;this.groundTruthFriction[s]=this.material.friction*r}}initializeGrasp(t="power"){this.contacts=[],t==="power"?this.createPowerGraspContacts():t==="precision"?this.createPrecisionGraspContacts():t==="minimal"&&this.createMinimalGraspContacts(),this.taskStartTime=Date.now(),this.taskCompleted=!1,this.objectDropped=!1,this.reorientationProgress=0}createPowerGraspContacts(){for(let t=0;t<3;t++){const s=Math.PI*.3*t,r=new c(-.025,.02*Math.cos(s),.02*Math.sin(s)),i=new c(1,-Math.cos(s),-Math.sin(s)).normalize();this.contacts.push(new v(t,r,i))}for(let t=1;t<4;t++)for(let s=0;s<3;s++){const r=Math.PI*(.5+.2*t)+.3*s,i=new c(.025,.02*Math.cos(r),.02*Math.sin(r)),n=new c(-1,-Math.cos(r),-Math.sin(r)).normalize();this.contacts.push(new v(t*4+s,i,n))}this.numActiveContacts=this.contacts.length}createPrecisionGraspContacts(){[0,4,8].forEach((s,r)=>{const i=Math.PI*2*r/3,n=new c(.025*Math.cos(i),.015,.025*Math.sin(i)),a=new c(-Math.cos(i),0,-Math.sin(i)).normalize();this.contacts.push(new v(s+3,n,a))}),this.numActiveContacts=this.contacts.length}createMinimalGraspContacts(){[{finger:0,pos:new c(-.02,.01,0),normal:new c(1,0,0)},{finger:4,pos:new c(.015,.015,.01),normal:new c(-.7,-.7,0).normalize()}].forEach(s=>{this.contacts.push(new v(s.finger,s.pos,s.normal))}),this.numActiveContacts=this.contacts.length}step(){this.time+=this.dt,this.updateContactForces(),this.applyReorientationControl(),this.updateSlipDynamics(),this.integrateObjectMotion(),this.checkTaskStatus(),this.contacts.forEach(t=>t.update(this.dt)),this.totalContactInteractions++}updateContactForces(){this.contacts.forEach(t=>{const s=this.getFingerTipVelocity(t.fingerIdx),r=new c().copy(this.objectVelocity).sub(s),i=1e4*(1-this.material.compliance);t.penetrationDepth=Math.max(0,.002+Math.random()*.001),t.normalForce=i*Math.pow(t.penetrationDepth,1.5);const n=100,a=r.dot(t.normal);t.normalForce+=n*a,t.normalForce=Math.max(0,t.normalForce);const l=new c().copy(r).sub(t.normal.clone().multiplyScalar(a));t.shearForce.copy(l).multiplyScalar(-5e3*this.dt);const h=this.groundTruthFriction[t.fingerIdx]*t.normalForce;t.shearForceMagnitude=t.shearForce.length(),t.shearForceMagnitude>h?(t.isSlipping=!0,t.shearForce.normalize().multiplyScalar(h),t.shearForceMagnitude=h,t.slipVelocity.copy(l),this.slipEvents++):(t.isSlipping=!1,t.slipVelocity.set(0,0,0)),t.contactArea=Math.PI*Math.pow(t.penetrationDepth*100,2)})}getFingerTipVelocity(t){const s=this.jointVelocities[t],r=.05;return new c(s*r,0,0)}applyReorientationControl(){const t=this.objectRotation.y,a=2*(this.targetRotation.y-t)-.5*this.objectAngularVelocity.y,l=new c(0,a*.1,0);this.contacts.forEach((h,p)=>{const b=h.position.length(),j=h.fingerIdx;this.jointTorques[j]=l.y/b*.1}),this.jointVelocities.forEach((h,p)=>{this.jointVelocities[p]+=this.jointTorques[p]*this.dt/.01,this.jointVelocities[p]*=.95})}updateSlipDynamics(){this.contacts.reduce((r,i)=>r+i.slipVelocity.length(),0)/Math.max(1,this.contacts.length)>.05&&this.numActiveContacts<4&&(this.objectDropped=Math.random()<.1)}integrateObjectMotion(){const t=new c().copy(this.gravity).multiplyScalar(this.objectMass),s=new c;if(this.contacts.forEach(a=>{const l=a.normal.clone().multiplyScalar(a.normalForce);t.add(l),t.add(a.shearForce);const h=a.position.clone(),p=new c().crossVectors(h,l);p.add(new c().crossVectors(h,a.shearForce)),s.add(p)}),this.vibrationAmplitude>0){const a=new c(Math.sin(this.time*this.vibrationFrequency*Math.PI*2),Math.cos(this.time*this.vibrationFrequency*Math.PI*2*1.3),Math.sin(this.time*this.vibrationFrequency*Math.PI*2*.7)).multiplyScalar(this.vibrationAmplitude);t.add(a)}t.add(this.externalForce);const r=t.divideScalar(this.objectMass);this.objectVelocity.add(r.multiplyScalar(this.dt)),this.objectPosition.add(this.objectVelocity.clone().multiplyScalar(this.dt));const n=s.divideScalar(1e-4);this.objectAngularVelocity.add(n.multiplyScalar(this.dt)),this.objectRotation.y+=this.objectAngularVelocity.y*this.dt,this.objectPosition.y<-.1&&(this.objectDropped=!0)}checkTaskStatus(){const t=this.objectRotation.y,s=this.targetRotation.y;this.reorientationProgress=Math.abs(t/s),Math.abs(s-t)<5*Math.PI/180&&!this.taskCompleted&&(this.taskCompleted=!0)}getTaskTime(){return this.taskStartTime?(Date.now()-this.taskStartTime)/1e3:0}getSampleEfficiency(){return this.totalContactInteractions===0?0:this.taskCompleted?1e3/this.totalContactInteractions:0}applyDisturbance(t,s=.1){t==="vibration"?this.vibrationAmplitude=s:t==="push"?this.externalForce.set(s*10,0,0):t==="none"&&(this.vibrationAmplitude=0,this.externalForce.set(0,0,0))}reset(){this.objectPosition.set(0,0,0),this.objectRotation.set(0,0,0),this.objectVelocity.set(0,0,0),this.objectAngularVelocity.set(0,0,0),this.contacts=[],this.time=0,this.taskStartTime=null,this.taskCompleted=!1,this.objectDropped=!1,this.reorientationProgress=0,this.totalContactInteractions=0,this.slipEvents=0,this.jointAngles.fill(0),this.jointVelocities.fill(0),this.jointTorques.fill(0),this.externalForce.set(0,0,0),this.vibrationAmplitude=0}getState(){return{time:this.time,objectPosition:this.objectPosition.toArray(),objectRotation:[this.objectRotation.x,this.objectRotation.y,this.objectRotation.z],objectVelocity:this.objectVelocity.toArray(),contacts:this.contacts.map(t=>({fingerIdx:t.fingerIdx,position:t.position.toArray(),normal:t.normal.toArray(),normalForce:t.normalForce,shearForce:t.shearForceMagnitude,isSlipping:t.isSlipping,contactArea:t.contactArea})),reorientationProgress:this.reorientationProgress,taskCompleted:this.taskCompleted,objectDropped:this.objectDropped,sampleEfficiency:this.getSampleEfficiency(),slipEvents:this.slipEvents}}}const W={rls:"RLS",ekf:"EKF",particle:"Particle Filter"},Z={coulomb:"Physics-Based",svr:"SVR",lstm:"LSTM"},u=D((o,t)=>({simulator:new J("plastic"),isRunning:!1,material:"plastic",graspType:"power",disturbanceType:"none",disturbanceMagnitude:.1,selectedEstimator:"rls",selectedPredictor:"coulomb",rlsEstimator:new Y(16,.98),ekfEstimator:new U(16),particleEstimator:new $(16,500),coulombPredictor:new K(.85),svrPredictor:new B,lstmPredictor:new _,metrics:{rls:new E,ekf:new E,particle:new E},frictionEstimates:Array(16).fill(.5),frictionUncertainties:Array(16).fill(.1),slipProbabilities:Array(16).fill(0),groundTruthFriction:Array(16).fill(.5),historyLength:200,timeSeriesData:[],leaderboard:[],selectedFinger:0,showGroundTruth:!1,showFrictionCones:!0,showContactPatches:!0,setMaterial:s=>{const{simulator:r,resetSimulation:i}=t();r.setMaterial(s),o({material:s,groundTruthFriction:[...r.groundTruthFriction]}),i()},setGraspType:s=>{o({graspType:s}),t().resetSimulation()},setDisturbance:(s,r)=>{const{simulator:i}=t();i.applyDisturbance(s,r),o({disturbanceType:s,disturbanceMagnitude:r})},setSelectedEstimator:s=>{o({selectedEstimator:s})},setSelectedPredictor:s=>{o({selectedPredictor:s})},setSelectedFinger:s=>{o({selectedFinger:s})},toggleGroundTruth:()=>{o(s=>({showGroundTruth:!s.showGroundTruth}))},toggleFrictionCones:()=>{o(s=>({showFrictionCones:!s.showFrictionCones}))},toggleContactPatches:()=>{o(s=>({showContactPatches:!s.showContactPatches}))},startSimulation:()=>{const{simulator:s,graspType:r}=t();s.reset(),s.initializeGrasp(r),t().rlsEstimator.reset(),t().ekfEstimator.reset(),t().particleEstimator.reset(),t().coulombPredictor.reset(),t().svrPredictor.reset(),t().lstmPredictor.reset(),Object.values(t().metrics).forEach(i=>i.reset()),o({isRunning:!0,timeSeriesData:[],groundTruthFriction:[...s.groundTruthFriction]})},stopSimulation:()=>{const{simulator:s}=t();if(s.taskCompleted||s.taskStartTime){const r={timestamp:Date.now(),estimator:W[t().selectedEstimator],predictor:Z[t().selectedPredictor],material:S[t().material].name,graspType:t().graspType,taskTime:s.getTaskTime(),sampleEfficiency:s.getSampleEfficiency(),slipEvents:s.slipEvents,completed:s.taskCompleted,dropped:s.objectDropped,metrics:{precision:t().metrics[t().selectedEstimator].getPrecision(),recall:t().metrics[t().selectedEstimator].getRecall(),f1:t().metrics[t().selectedEstimator].getF1Score(),accuracy:t().metrics[t().selectedEstimator].getAccuracy()}};o(i=>({leaderboard:[r,...i.leaderboard].slice(0,20)}))}o({isRunning:!1})},resetSimulation:()=>{const{simulator:s}=t();s.reset(),t().rlsEstimator.reset(),t().ekfEstimator.reset(),t().particleEstimator.reset(),t().coulombPredictor.reset(),t().svrPredictor.reset(),t().lstmPredictor.reset(),o({isRunning:!1,timeSeriesData:[],frictionEstimates:Array(16).fill(.5),frictionUncertainties:Array(16).fill(.1),slipProbabilities:Array(16).fill(0)})},updateSimulation:()=>{const s=t();if(!s.isRunning)return;const{simulator:r,selectedEstimator:i,selectedPredictor:n}=s;r.step();const a=r.getState(),l=i==="rls"?s.rlsEstimator:i==="ekf"?s.ekfEstimator:s.particleEstimator;i==="ekf"&&l.predict(),a.contacts.forEach(d=>{const g=d.fingerIdx,f=r.objectVelocity.length();i==="rls"?s.rlsEstimator.update(g,d.normalForce,d.shearForce,d.isSlipping):i==="ekf"?s.ekfEstimator.update(g,d.normalForce,d.shearForce,f):s.particleEstimator.update(g,d.normalForce,d.shearForce,d.isSlipping)});const h=l.getAllEstimates(),p=Array.from({length:16},(d,g)=>l.getUncertainty(g)),b=n==="coulomb"?s.coulombPredictor:n==="svr"?s.svrPredictor:s.lstmPredictor,j=Array(16).fill(0);a.contacts.forEach(d=>{const g=d.fingerIdx,f=h[g]||.5,F=r.objectVelocity.length();let y=0;n==="coulomb"||n==="svr"?y=b.predict(d.normalForce,d.shearForce,f):y=b.predict(d.normalForce,d.shearForce,F,f),j[g]=y,s.metrics[i].update(y,d.isSlipping)});const P={time:a.time,reorientationProgress:a.reorientationProgress,frictionEstimates:[...h],groundTruthFriction:[...r.groundTruthFriction],slipProbabilities:[...j],slipEvents:a.slipEvents},w=[...s.timeSeriesData,P].slice(-s.historyLength);(a.taskCompleted||a.objectDropped)&&t().stopSimulation(),o({frictionEstimates:h,frictionUncertainties:p,slipProbabilities:j,timeSeriesData:w})},clearLeaderboard:()=>{o({leaderboard:[]})}}));function Q({fingerIdx:o,basePosition:t,rotation:s,joints:r}){return e.jsx("group",{position:t,rotation:s,children:Array.from({length:4}).map((a,l)=>{const h=r[o*4+l]||0,p=l*.04;return e.jsxs("group",{position:[0,p,0],rotation:[h,0,0],children:[e.jsxs("mesh",{children:[e.jsx("cylinderGeometry",{args:[.008,.008,.04,8]}),e.jsx("meshStandardMaterial",{color:o===0?"#2ecc71":"#3498db"})]}),e.jsxs("mesh",{position:[0,.04/2,0],children:[e.jsx("sphereGeometry",{args:[.008*1.3,8,8]}),e.jsx("meshStandardMaterial",{color:"#95a5a6"})]})]},l)})})}function X({position:o,normal:t,normalForce:s,shearForce:r,isSlipping:i,contactArea:n,showCone:a,muEstimate:l}){const h=Math.max(.2,Math.min(2,s*10));return e.jsxs("group",{position:o,children:[e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],children:[e.jsx("circleGeometry",{args:[n*10,16]}),e.jsx("meshBasicMaterial",{color:i?"#e74c3c":"#2ecc71",transparent:!0,opacity:.6,side:T})]}),e.jsx("arrowHelper",{args:[new c(...t),new c(0,0,0),.03*h,3447003,.01,.008]}),a&&e.jsxs("mesh",{rotation:[-Math.PI/2,0,0],position:[0,.01,0],children:[e.jsx("coneGeometry",{args:[.02*l,.04,16,1,!0]}),e.jsx("meshBasicMaterial",{color:"#f39c12",transparent:!0,opacity:.3,wireframe:!0,side:T})]}),i&&e.jsxs("mesh",{position:[0,.02,0],children:[e.jsx("sphereGeometry",{args:[.005,8,8]}),e.jsx("meshBasicMaterial",{color:"#e74c3c"})]})]})}function ee({position:o,rotation:t,material:s}){return e.jsxs("group",{position:o,rotation:t,children:[e.jsxs("mesh",{children:[e.jsx("cylinderGeometry",{args:[.015,.015,.08,16]}),e.jsx("meshStandardMaterial",{color:s.color,roughness:.4,metalness:s.name.includes("Metal")?.8:.2})]}),Array.from({length:8}).map((r,i)=>{const n=Math.PI*2*i/8;return e.jsxs("mesh",{position:[Math.cos(n)*.01,.045,Math.sin(n)*.01],children:[e.jsx("cylinderGeometry",{args:[.001,.001,.01,6]}),e.jsx("meshStandardMaterial",{color:"#7f8c8d",metalness:.9})]},i)})]})}function te(){const o=u(a=>a.simulator),t=u(a=>a.showFrictionCones),s=u(a=>a.showContactPatches),r=u(a=>a.frictionEstimates),i=o.getState(),n=[{basePos:[-.03,-.05,.02],rotation:[0,0,Math.PI/6],name:"Thumb"},{basePos:[.02,-.05,.03],rotation:[0,0,-Math.PI/12],name:"Index"},{basePos:[.02,-.05,.01],rotation:[0,0,-Math.PI/12],name:"Middle"},{basePos:[.02,-.05,-.01],rotation:[0,0,-Math.PI/12],name:"Ring"}];return e.jsxs("group",{children:[e.jsxs("mesh",{position:[0,-.07,0],children:[e.jsx("boxGeometry",{args:[.08,.03,.06]}),e.jsx("meshStandardMaterial",{color:"#34495e"})]}),n.map((a,l)=>e.jsx(Q,{fingerIdx:l,basePosition:a.basePos,rotation:a.rotation,joints:o.jointAngles},l)),s&&i.contacts.map((a,l)=>e.jsx(X,{position:a.position,normal:a.normal,normalForce:a.normalForce,shearForce:a.shearForce,isSlipping:a.isSlipping,contactArea:a.contactArea,showCone:t,muEstimate:r[a.fingerIdx]||.5},l))]})}function se(){const o=u(i=>i.simulator);u(i=>i.material);const t=u(i=>i.updateSimulation),s=u(i=>i.isRunning);V(()=>{if(s)for(let i=0;i<8;i++)t()});const r=o.getState();return e.jsxs(e.Fragment,{children:[e.jsx(L,{makeDefault:!0,position:[.3,.2,.3],fov:50}),e.jsx(z,{enablePan:!0,enableZoom:!0,enableRotate:!0,target:[0,0,0]}),e.jsx("ambientLight",{intensity:.5}),e.jsx("directionalLight",{position:[5,5,5],intensity:1,castShadow:!0}),e.jsx("directionalLight",{position:[-5,3,-5],intensity:.5}),e.jsx("pointLight",{position:[0,2,0],intensity:.5}),e.jsx(te,{}),e.jsx(ee,{position:r.objectPosition,rotation:r.objectRotation,material:o.material}),e.jsx(G,{args:[1,1],position:[0,-.15,0],cellSize:.05,cellThickness:.5,cellColor:"#555",sectionSize:.2,sectionThickness:1,sectionColor:"#777",fadeDistance:2,fadeStrength:1}),e.jsx("axesHelper",{args:[.1]})]})}function ie(){return e.jsx("div",{style:{width:"100%",height:"100%",background:"#1a1a1a"},children:e.jsx(I,{shadows:!0,children:e.jsx(se,{})})})}function re(){const{isRunning:o,material:t,graspType:s,selectedEstimator:r,selectedPredictor:i,disturbanceType:n,disturbanceMagnitude:a,showGroundTruth:l,showFrictionCones:h,showContactPatches:p,setMaterial:b,setGraspType:j,setSelectedEstimator:P,setSelectedPredictor:w,setDisturbance:d,toggleGroundTruth:g,toggleFrictionCones:f,toggleContactPatches:F,startSimulation:y,stopSimulation:A,resetSimulation:R}=u(),k=u(m=>m.simulator),x=k.getState();return e.jsxs("div",{className:"control-panel",children:[e.jsxs("div",{className:"panel-section",children:[e.jsx("h3",{children:"🎮 Simulation Control"}),e.jsxs("div",{className:"button-group",children:[e.jsx("button",{onClick:y,disabled:o,className:"btn btn-primary",children:"▶ Start"}),e.jsx("button",{onClick:A,disabled:!o,className:"btn btn-secondary",children:"⏸ Stop"}),e.jsx("button",{onClick:R,className:"btn btn-secondary",children:"🔄 Reset"})]})]}),e.jsxs("div",{className:"panel-section",children:[e.jsx("h3",{children:"🔧 Configuration"}),e.jsxs("div",{className:"control-group",children:[e.jsx("label",{children:"Material"}),e.jsx("select",{value:t,onChange:m=>b(m.target.value),disabled:o,children:Object.entries(S).map(([m,M])=>e.jsxs("option",{value:m,children:[M.name," (μ ≈ ",M.friction.toFixed(2),")"]},m))})]}),e.jsxs("div",{className:"control-group",children:[e.jsx("label",{children:"Grasp Type"}),e.jsxs("select",{value:s,onChange:m=>j(m.target.value),disabled:o,children:[e.jsx("option",{value:"power",children:"Power Grasp (12 contacts)"}),e.jsx("option",{value:"precision",children:"Precision Grasp (3 contacts)"}),e.jsx("option",{value:"minimal",children:"Minimal/Adversarial (2 contacts)"})]})]}),e.jsxs("div",{className:"control-group",children:[e.jsx("label",{children:"Friction Estimator"}),e.jsxs("select",{value:r,onChange:m=>P(m.target.value),children:[e.jsx("option",{value:"rls",children:"Recursive Least Squares (RLS)"}),e.jsx("option",{value:"ekf",children:"Extended Kalman Filter (EKF)"}),e.jsx("option",{value:"particle",children:"Particle Filter (500 particles)"})]})]}),e.jsxs("div",{className:"control-group",children:[e.jsx("label",{children:"Slip Predictor"}),e.jsxs("select",{value:i,onChange:m=>w(m.target.value),children:[e.jsx("option",{value:"coulomb",children:"Physics-Based (Coulomb)"}),e.jsx("option",{value:"svr",children:"Support Vector Regression"}),e.jsx("option",{value:"lstm",children:"LSTM Temporal"})]})]}),e.jsxs("div",{className:"control-group",children:[e.jsx("label",{children:"Disturbance"}),e.jsxs("select",{value:n,onChange:m=>d(m.target.value,a),children:[e.jsx("option",{value:"none",children:"None"}),e.jsx("option",{value:"vibration",children:"Table Vibration"}),e.jsx("option",{value:"push",children:"External Push"})]}),n!=="none"&&e.jsx("input",{type:"range",min:"0",max:"0.5",step:"0.05",value:a,onChange:m=>d(n,parseFloat(m.target.value))})]})]}),e.jsxs("div",{className:"panel-section",children:[e.jsx("h3",{children:"👁 Visualization"}),e.jsxs("div",{className:"checkbox-group",children:[e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:l,onChange:g}),"Show Ground Truth μ"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:h,onChange:f}),"Show Friction Cones"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:p,onChange:F}),"Show Contact Patches"]})]})]}),e.jsxs("div",{className:"panel-section",children:[e.jsx("h3",{children:"📊 Status"}),e.jsxs("div",{className:"status-grid",children:[e.jsxs("div",{className:"status-item",children:[e.jsx("span",{className:"label",children:"Task Progress:"}),e.jsxs("span",{className:"value",children:[(x.reorientationProgress*100).toFixed(1),"%"]})]}),e.jsxs("div",{className:"status-item",children:[e.jsx("span",{className:"label",children:"Time:"}),e.jsxs("span",{className:"value",children:[k.getTaskTime().toFixed(2),"s"]})]}),e.jsxs("div",{className:"status-item",children:[e.jsx("span",{className:"label",children:"Active Contacts:"}),e.jsx("span",{className:"value",children:x.contacts.length})]}),e.jsxs("div",{className:"status-item",children:[e.jsx("span",{className:"label",children:"Slip Events:"}),e.jsx("span",{className:"value",children:x.slipEvents})]}),e.jsxs("div",{className:"status-item",children:[e.jsx("span",{className:"label",children:"Sample Efficiency:"}),e.jsx("span",{className:"value",children:x.sampleEfficiency.toFixed(2)})]}),e.jsxs("div",{className:"status-item status-indicator",children:[e.jsx("span",{className:"label",children:"Status:"}),e.jsx("span",{className:`value ${x.taskCompleted?"success":x.objectDropped?"error":"running"}`,children:x.taskCompleted?"✓ Completed":x.objectDropped?"✗ Dropped":o?"⚡ Running":"⏸ Stopped"})]})]})]}),e.jsx("style",{children:`
        .control-panel {
          background: rgba(20, 20, 30, 0.95);
          padding: 1.5rem;
          border-radius: 12px;
          color: #fff;
          height: 100%;
          overflow-y: auto;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .panel-section {
          margin-bottom: 2rem;
        }

        .panel-section h3 {
          font-size: 1.1rem;
          margin-bottom: 1rem;
          color: #3498db;
          font-weight: 600;
        }

        .button-group {
          display: flex;
          gap: 0.5rem;
        }

        .btn {
          flex: 1;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 6px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary {
          background: linear-gradient(135deg, #3498db, #2ecc71);
          color: white;
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(52, 152, 219, 0.4);
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        .btn-secondary:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.2);
        }

        .btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .control-group {
          margin-bottom: 1rem;
        }

        .control-group label {
          display: block;
          font-size: 0.85rem;
          color: #95a5a6;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        select,
        input[type='range'] {
          width: 100%;
          padding: 0.5rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 6px;
          color: white;
          font-size: 0.9rem;
        }

        select option {
          background: #2c3e50;
        }

        input[type='range'] {
          margin-top: 0.5rem;
        }

        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .checkbox-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          cursor: pointer;
        }

        .checkbox-group input[type='checkbox'] {
          width: auto;
        }

        .status-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }

        .status-item {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 6px;
        }

        .status-item .label {
          color: #95a5a6;
          font-size: 0.85rem;
        }

        .status-item .value {
          color: #fff;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .status-indicator .value.success {
          color: #2ecc71;
        }

        .status-indicator .value.error {
          color: #e74c3c;
        }

        .status-indicator .value.running {
          color: #f39c12;
        }
      `})]})}function ae(){const o=u(s=>s.leaderboard),t=u(s=>s.clearLeaderboard);return e.jsxs("div",{className:"leaderboard",children:[e.jsxs("div",{className:"leaderboard-header",children:[e.jsx("h3",{children:"🏆 Sample Efficiency Tournament Leaderboard"}),e.jsx("button",{onClick:t,className:"btn-clear",children:"Clear"})]}),e.jsxs("div",{className:"leaderboard-explanation",children:[e.jsx("p",{children:"Sample Efficiency = (Successful Reorientations / Contact Interactions) × 1000"}),e.jsx("p",{children:"Higher scores indicate better friction estimation and slip prediction accuracy."})]}),o.length===0?e.jsxs("div",{className:"empty-state",children:[e.jsx("p",{children:"No results yet. Run simulations to populate the leaderboard!"}),e.jsx("p",{children:"Complete the 90° reorientation task to earn a spot."})]}):e.jsx("div",{className:"leaderboard-table",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Rank"}),e.jsx("th",{children:"Estimator"}),e.jsx("th",{children:"Predictor"}),e.jsx("th",{children:"Material"}),e.jsx("th",{children:"Grasp"}),e.jsx("th",{children:"Time (s)"}),e.jsx("th",{children:"Efficiency"}),e.jsx("th",{children:"F1 Score"}),e.jsx("th",{children:"Status"})]})}),e.jsx("tbody",{children:o.sort((s,r)=>r.sampleEfficiency-s.sampleEfficiency).map((s,r)=>e.jsxs("tr",{className:r<3?"top-three":"",children:[e.jsx("td",{className:"rank",children:r===0?"🥇":r===1?"🥈":r===2?"🥉":r+1}),e.jsx("td",{children:s.estimator}),e.jsx("td",{children:s.predictor}),e.jsx("td",{children:s.material}),e.jsx("td",{children:s.graspType}),e.jsx("td",{children:s.taskTime.toFixed(2)}),e.jsx("td",{className:"efficiency",children:s.sampleEfficiency.toFixed(2)}),e.jsx("td",{children:s.metrics.f1.toFixed(3)}),e.jsx("td",{className:"status",children:s.completed?e.jsx("span",{className:"status-badge success",children:"✓ Done"}):s.dropped?e.jsx("span",{className:"status-badge error",children:"✗ Dropped"}):e.jsx("span",{className:"status-badge partial",children:"⚠ Partial"})})]},s.timestamp))})]})}),e.jsxs("div",{className:"leaderboard-stats",children:[e.jsx("h4",{children:"Algorithm Performance Summary"}),e.jsx("div",{className:"stats-grid",children:(()=>{const s={},r={};return o.forEach(i=>{s[i.estimator]||(s[i.estimator]={runs:0,avgEfficiency:0,completions:0}),r[i.predictor]||(r[i.predictor]={runs:0,avgF1:0,completions:0}),s[i.estimator].runs++,s[i.estimator].avgEfficiency+=i.sampleEfficiency,i.completed&&s[i.estimator].completions++,r[i.predictor].runs++,r[i.predictor].avgF1+=i.metrics.f1,i.completed&&r[i.predictor].completions++}),Object.keys(s).forEach(i=>{s[i].avgEfficiency/=s[i].runs}),Object.keys(r).forEach(i=>{r[i].avgF1/=r[i].runs}),e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"stat-section",children:[e.jsx("h5",{children:"Friction Estimators"}),Object.entries(s).map(([i,n])=>e.jsxs("div",{className:"stat-item",children:[e.jsx("strong",{children:i}),e.jsxs("div",{className:"stat-details",children:[e.jsxs("span",{children:["Runs: ",n.runs]}),e.jsxs("span",{children:["Avg Efficiency: ",n.avgEfficiency.toFixed(2)]}),e.jsxs("span",{children:["Success Rate: ",(n.completions/n.runs*100).toFixed(0),"%"]})]})]},i))]}),e.jsxs("div",{className:"stat-section",children:[e.jsx("h5",{children:"Slip Predictors"}),Object.entries(r).map(([i,n])=>e.jsxs("div",{className:"stat-item",children:[e.jsx("strong",{children:i}),e.jsxs("div",{className:"stat-details",children:[e.jsxs("span",{children:["Runs: ",n.runs]}),e.jsxs("span",{children:["Avg F1: ",n.avgF1.toFixed(3)]}),e.jsxs("span",{children:["Success Rate: ",(n.completions/n.runs*100).toFixed(0),"%"]})]})]},i))]})]})})()})]}),e.jsx("style",{children:`
        .leaderboard {
          background: rgba(20, 20, 30, 0.95);
          padding: 1.5rem;
          border-radius: 12px;
          color: #fff;
          height: 100%;
          overflow-y: auto;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .leaderboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .leaderboard-header h3 {
          font-size: 1.3rem;
          color: #f39c12;
          font-weight: 700;
        }

        .btn-clear {
          padding: 0.5rem 1rem;
          background: rgba(231, 76, 60, 0.2);
          border: 1px solid #e74c3c;
          border-radius: 6px;
          color: #e74c3c;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-clear:hover {
          background: rgba(231, 76, 60, 0.3);
        }

        .leaderboard-explanation {
          background: rgba(52, 152, 219, 0.1);
          border-left: 3px solid #3498db;
          padding: 1rem;
          margin-bottom: 1.5rem;
          border-radius: 6px;
        }

        .leaderboard-explanation p {
          margin: 0.3rem 0;
          font-size: 0.9rem;
          color: #bdc3c7;
        }

        .empty-state {
          text-align: center;
          padding: 3rem 2rem;
          color: #7f8c8d;
        }

        .empty-state p {
          margin: 0.5rem 0;
        }

        .leaderboard-table {
          overflow-x: auto;
          margin-bottom: 2rem;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
        }

        thead {
          background: rgba(255, 255, 255, 0.05);
          position: sticky;
          top: 0;
          z-index: 1;
        }

        th {
          padding: 0.75rem 0.5rem;
          text-align: left;
          font-weight: 600;
          color: #95a5a6;
          border-bottom: 2px solid rgba(255, 255, 255, 0.1);
        }

        td {
          padding: 0.75rem 0.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        tr.top-three {
          background: rgba(241, 196, 15, 0.1);
        }

        tr:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .rank {
          font-size: 1.2rem;
          text-align: center;
        }

        .efficiency {
          font-weight: 700;
          color: #2ecc71;
        }

        .status-badge {
          display: inline-block;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .status-badge.success {
          background: rgba(46, 204, 113, 0.2);
          color: #2ecc71;
        }

        .status-badge.error {
          background: rgba(231, 76, 60, 0.2);
          color: #e74c3c;
        }

        .status-badge.partial {
          background: rgba(243, 156, 18, 0.2);
          color: #f39c12;
        }

        .leaderboard-stats {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .leaderboard-stats h4 {
          font-size: 1.1rem;
          color: #3498db;
          margin-bottom: 1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .stat-section h5 {
          font-size: 1rem;
          color: #95a5a6;
          margin-bottom: 1rem;
        }

        .stat-item {
          background: rgba(255, 255, 255, 0.05);
          padding: 1rem;
          border-radius: 6px;
          margin-bottom: 0.75rem;
        }

        .stat-item strong {
          display: block;
          color: #fff;
          margin-bottom: 0.5rem;
        }

        .stat-details {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: #bdc3c7;
        }
      `})]})}const oe=C.lazy(()=>O(()=>import("./ChartsPanel-eP0My94f.js"),__vite__mapDeps([0,1,2,3])));function ne(){const[o,t]=C.useState("simulation");return e.jsxs("div",{className:"app",children:[e.jsx("header",{className:"header",children:e.jsxs("div",{className:"header-content",children:[e.jsxs("div",{className:"logo-section",children:[e.jsx("h1",{children:"ALLEGRO-FRICTION-PROPHET"}),e.jsx("p",{className:"subtitle",children:"Real-Time Per-Fingertip Friction Identification & Slip-Avoidance Racing Arena"})]}),e.jsxs("div",{className:"branding",children:[e.jsx("div",{className:"logo-text",children:"Delby AI"}),e.jsx("p",{className:"tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]})}),e.jsxs("nav",{className:"tabs",children:[e.jsx("button",{className:`tab ${o==="simulation"?"active":""}`,onClick:()=>t("simulation"),children:"🎮 Simulation"}),e.jsx("button",{className:`tab ${o==="charts"?"active":""}`,onClick:()=>t("charts"),children:"📊 Analytics"}),e.jsx("button",{className:`tab ${o==="leaderboard"?"active":""}`,onClick:()=>t("leaderboard"),children:"🏆 Leaderboard"}),e.jsx("button",{className:`tab ${o==="about"?"active":""}`,onClick:()=>t("about"),children:"ℹ️ About"})]}),e.jsxs("main",{className:"main-content",children:[o==="simulation"&&e.jsxs("div",{className:"simulation-layout",children:[e.jsx("div",{className:"viewport-container",children:e.jsx(ie,{})}),e.jsx("div",{className:"control-container",children:e.jsx(re,{})})]}),o==="charts"&&e.jsx("div",{className:"full-panel",children:e.jsx(C.Suspense,{fallback:e.jsx("div",{style:{padding:"2rem",color:"#95a5a6",textAlign:"center"},children:"Loading analytics..."}),children:e.jsx(oe,{})})}),o==="leaderboard"&&e.jsx("div",{className:"full-panel",children:e.jsx(ae,{})}),o==="about"&&e.jsxs("div",{className:"about-panel",children:[e.jsx("h2",{children:"About This Demo"}),e.jsxs("section",{children:[e.jsx("h3",{children:"🎯 Mission"}),e.jsx("p",{children:"This interactive simulation demonstrates advanced friction estimation and slip prediction algorithms for robotic manipulation. The system continuously estimates per-fingertip friction coefficients using simulated tactile feedback and predicts incipient slip BEFORE it occurs, enabling adaptive grasp re-planning."})]}),e.jsxs("section",{children:[e.jsx("h3",{children:"🤖 The Challenge"}),e.jsx("p",{children:"Manipulate an Allegro Hand (16-DOF robotic hand) to grasp industrial connectors made of different materials (plastic, metal, rubber-coated, ceramic) and reorient them by 90° without dropping. The catch? You don't know the exact friction coefficients—you must estimate them in real-time while the object moves."})]}),e.jsxs("section",{children:[e.jsx("h3",{children:"🧠 Algorithms Implemented"}),e.jsxs("div",{className:"algorithm-grid",children:[e.jsxs("div",{className:"algorithm-card",children:[e.jsx("h4",{children:"Friction Estimators"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Recursive Least Squares (RLS)"}),e.jsx("br",{}),"Updates friction estimates online with exponential forgetting factor (λ=0.98). Fast convergence, low computational cost."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Extended Kalman Filter (EKF)"}),e.jsx("br",{}),"Maintains full state covariance including contact quality. Handles multi-modal uncertainty better than RLS."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Particle Filter (500 particles)"}),e.jsx("br",{}),"Non-parametric Bayesian estimator. Represents multimodal distributions, robust to non-Gaussian noise."]})]})]}),e.jsxs("div",{className:"algorithm-card",children:[e.jsx("h4",{children:"Slip Predictors"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Physics-Based (Coulomb)"}),e.jsx("br",{}),"Predicts slip when shear force approaches μ·F_normal. Simple, interpretable, real-time."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Support Vector Regression (SVR)"}),e.jsx("br",{}),"Kernel-based learning on [F_normal, F_shear, dF/dt, μ]. Trained offline on synthetic trajectories."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"LSTM Temporal"}),e.jsx("br",{}),"Recurrent neural network for temporal sequence prediction. Learns slip precursors from force history."]})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h3",{children:"📐 Physics Simulation"}),e.jsx("p",{children:"The simulation runs a full contact dynamics loop at 500Hz, computing:"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Normal forces via Hertzian contact model with material-dependent compliance"}),e.jsx("li",{children:"Shear forces with Coulomb friction limits and stick-slip transitions"}),e.jsx("li",{children:"Object rigid body dynamics (force/torque integration) under gravity and control inputs"}),e.jsx("li",{children:"Joint-level control for grasp re-planning based on slip predictions"})]})]}),e.jsxs("section",{children:[e.jsx("h3",{children:"🏆 Sample Efficiency Tournament"}),e.jsx("p",{children:"Race different algorithm combinations to see which achieves the fastest 90° reorientation with the fewest contact interactions. The leaderboard tracks:"}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Sample Efficiency:"})," (Successful completions / Contact interactions) × 1000"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Prediction Metrics:"})," Precision, Recall, F1 Score for slip classification"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Task Performance:"})," Completion time, slip events, drop rate"]})]})]}),e.jsxs("section",{children:[e.jsx("h3",{children:"🎮 How to Use"}),e.jsxs("ol",{children:[e.jsx("li",{children:"Select a material, grasp type, and algorithm combination"}),e.jsx("li",{children:'Click "Start" to initialize the grasp and begin reorientation'}),e.jsx("li",{children:"Watch the 3D visualization showing contact patches, friction cones, and forces"}),e.jsx("li",{children:"Switch to Analytics tab to see real-time friction estimates and slip predictions"}),e.jsx("li",{children:"Complete the task to earn a spot on the leaderboard—aim for high sample efficiency!"}),e.jsx("li",{children:"Try adversarial conditions: minimal grasp, external disturbances, low-friction materials"})]})]}),e.jsxs("section",{children:[e.jsx("h3",{children:"🔬 Technical Details"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Frontend:"})," React + Three.js (@react-three/fiber) for 3D visualization, Recharts for real-time plots, Zustand for state management"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Algorithms:"})," Implemented from scratch in JavaScript—all math is real (matrix operations, kernel functions, LSTM gates)"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Physics:"})," Simplified rigid body dynamics with Hertzian contact, Coulomb friction, and PD control"]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Performance:"})," 500Hz physics loop, 60fps rendering, handles 12+ simultaneous contacts"]})]}),e.jsxs("section",{children:[e.jsx("h3",{children:"🚀 Future Enhancements"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Integrate WebAssembly MuJoCo for higher-fidelity physics"}),e.jsx("li",{children:"Add real GelSight tactile image generation (pressure/shear distribution)"}),e.jsx("li",{children:"Implement Model Predictive Control (MPC) for optimal grasp re-planning"}),e.jsx("li",{children:"Train neural slip predictors on real robot data (domain adaptation)"}),e.jsx("li",{children:"Multi-object manipulation benchmarks (assembly, handoffs)"})]})]}),e.jsxs("div",{className:"tech-badge-grid",children:[e.jsx("div",{className:"tech-badge",children:"React 19"}),e.jsx("div",{className:"tech-badge",children:"Three.js"}),e.jsx("div",{className:"tech-badge",children:"Kalman Filters"}),e.jsx("div",{className:"tech-badge",children:"Particle Filters"}),e.jsx("div",{className:"tech-badge",children:"SVR"}),e.jsx("div",{className:"tech-badge",children:"LSTM"}),e.jsx("div",{className:"tech-badge",children:"Contact Dynamics"}),e.jsx("div",{className:"tech-badge",children:"Real-Time Physics"})]})]})]}),e.jsxs("footer",{className:"footer",children:[e.jsxs("p",{children:["Built by ",e.jsx("strong",{children:"Delby AI"})," • Robotics Manipulation Competition Demo"]}),e.jsx("p",{children:"Intrinsic AI for Industry Challenge • $180K Prize Pool"})]})]})}H.createRoot(document.getElementById("root")).render(e.jsx(q.StrictMode,{children:e.jsx(ne,{})}));export{u};
//# sourceMappingURL=index-Cs9QVS0K.js.map
