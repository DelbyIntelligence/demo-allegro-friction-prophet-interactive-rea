import{j as e}from"./three-vendor-B-kCTvxg.js";import{u as s}from"./index-Cs9QVS0K.js";import{R as l,L as F,C as u,X as p,Y as f,T as j,a as m,b as g,c as v,P as N,d as T,e as P,f as b,B as C,g as y}from"./charts-zSDnILpw.js";import"./algorithms-N2xvQtxL.js";function w(){const o=s(i=>i.timeSeriesData),n=s(i=>i.showGroundTruth),t=s(i=>i.selectedFinger),r=o.map(i=>{var a,d;return{time:i.time.toFixed(2),estimated:((a=i.frictionEstimates[t])==null?void 0:a.toFixed(3))||0,groundTruth:n?(d=i.groundTruthFriction[t])==null?void 0:d.toFixed(3):null}});return e.jsxs("div",{className:"chart-container",children:[e.jsxs("h3",{children:["Friction Coefficient Estimation - Finger ",t]}),e.jsx(l,{width:"100%",height:250,children:e.jsxs(F,{data:r,children:[e.jsx(u,{strokeDasharray:"3 3",stroke:"rgba(255,255,255,0.1)"}),e.jsx(p,{dataKey:"time",stroke:"#95a5a6",label:{value:"Time (s)",position:"insideBottom",offset:-5}}),e.jsx(f,{stroke:"#95a5a6",domain:[0,1.5],label:{value:"μ",angle:-90,position:"insideLeft"}}),e.jsx(j,{contentStyle:{background:"rgba(20, 20, 30, 0.95)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:"6px"}}),e.jsx(m,{}),e.jsx(g,{type:"monotone",dataKey:"estimated",stroke:"#3498db",strokeWidth:2,dot:!1,name:"Estimated μ"}),n&&e.jsx(g,{type:"monotone",dataKey:"groundTruth",stroke:"#e74c3c",strokeWidth:2,strokeDasharray:"5 5",dot:!1,name:"Ground Truth μ"})]})})]})}function R(){const o=s(r=>r.timeSeriesData),n=s(r=>r.selectedFinger),t=o.map(r=>({time:r.time.toFixed(2),slipProbability:(r.slipProbabilities[n]*100).toFixed(1)}));return e.jsxs("div",{className:"chart-container",children:[e.jsxs("h3",{children:["Slip Probability Prediction - Finger ",n]}),e.jsx(l,{width:"100%",height:250,children:e.jsxs(F,{data:t,children:[e.jsx(u,{strokeDasharray:"3 3",stroke:"rgba(255,255,255,0.1)"}),e.jsx(p,{dataKey:"time",stroke:"#95a5a6",label:{value:"Time (s)",position:"insideBottom",offset:-5}}),e.jsx(f,{stroke:"#95a5a6",domain:[0,100],label:{value:"Slip Probability (%)",angle:-90,position:"insideLeft"}}),e.jsx(j,{contentStyle:{background:"rgba(20, 20, 30, 0.95)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:"6px"}}),e.jsx(m,{}),e.jsx(g,{type:"monotone",dataKey:"slipProbability",stroke:"#f39c12",strokeWidth:2,dot:!1,name:"Slip Probability"})]})})]})}function D(){const o=s(a=>a.frictionEstimates),n=s(a=>a.groundTruthFriction),t=s(a=>a.showGroundTruth),i=["Thumb","Index","Middle","Ring"].map((a,d)=>{const c=d*4,k=o.slice(c,c+4).reduce((h,x)=>h+x,0)/4,S=n.slice(c,c+4).reduce((h,x)=>h+x,0)/4;return{finger:a,estimated:k.toFixed(3),groundTruth:t?S.toFixed(3):null}});return e.jsxs("div",{className:"chart-container",children:[e.jsx("h3",{children:"Per-Finger Friction Coefficient"}),e.jsx(l,{width:"100%",height:300,children:e.jsxs(v,{data:i,children:[e.jsx(N,{stroke:"rgba(255,255,255,0.2)"}),e.jsx(T,{dataKey:"finger",stroke:"#95a5a6"}),e.jsx(P,{angle:90,domain:[0,1.5],stroke:"#95a5a6"}),e.jsx(b,{name:"Estimated",dataKey:"estimated",stroke:"#3498db",fill:"#3498db",fillOpacity:.4}),t&&e.jsx(b,{name:"Ground Truth",dataKey:"groundTruth",stroke:"#e74c3c",fill:"#e74c3c",fillOpacity:.2}),e.jsx(m,{})]})})]})}function E(){const o=s(a=>a.selectedEstimator),t=s(a=>a.metrics)[o],r=t.getConfusionMatrix(),i=[{predicted:"No Slip",actualNoSlip:r.tn,actualSlip:r.fn},{predicted:"Slip",actualNoSlip:r.fp,actualSlip:r.tp}];return e.jsxs("div",{className:"chart-container",children:[e.jsx("h3",{children:"Slip Prediction Confusion Matrix"}),e.jsxs("div",{className:"metrics-summary",children:[e.jsxs("div",{className:"metric",children:[e.jsx("span",{children:"Precision:"}),e.jsx("span",{children:t.getPrecision().toFixed(3)})]}),e.jsxs("div",{className:"metric",children:[e.jsx("span",{children:"Recall:"}),e.jsx("span",{children:t.getRecall().toFixed(3)})]}),e.jsxs("div",{className:"metric",children:[e.jsx("span",{children:"F1 Score:"}),e.jsx("span",{children:t.getF1Score().toFixed(3)})]}),e.jsxs("div",{className:"metric",children:[e.jsx("span",{children:"Accuracy:"}),e.jsx("span",{children:t.getAccuracy().toFixed(3)})]})]}),e.jsx(l,{width:"100%",height:200,children:e.jsxs(C,{data:i,layout:"vertical",children:[e.jsx(u,{strokeDasharray:"3 3",stroke:"rgba(255,255,255,0.1)"}),e.jsx(p,{type:"number",stroke:"#95a5a6"}),e.jsx(f,{type:"category",dataKey:"predicted",stroke:"#95a5a6"}),e.jsx(j,{contentStyle:{background:"rgba(20, 20, 30, 0.95)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:"6px"}}),e.jsx(m,{}),e.jsx(y,{dataKey:"actualNoSlip",fill:"#2ecc71",name:"Actual: No Slip"}),e.jsx(y,{dataKey:"actualSlip",fill:"#e74c3c",name:"Actual: Slip"})]})})]})}function I(){const o=s(t=>t.selectedFinger),n=s(t=>t.setSelectedFinger);return e.jsxs("div",{className:"charts-panel",children:[e.jsxs("div",{className:"finger-selector",children:[e.jsx("label",{children:"Select Finger:"}),e.jsx("select",{value:o,onChange:t=>n(parseInt(t.target.value)),children:Array.from({length:16},(t,r)=>{const i=["Thumb","Index","Middle","Ring"],a=Math.floor(r/4),d=r%4;return e.jsxs("option",{value:r,children:[i[a]," - Joint ",d]},r)})})]}),e.jsxs("div",{className:"charts-grid",children:[e.jsx(w,{}),e.jsx(R,{}),e.jsx(D,{}),e.jsx(E,{})]}),e.jsx("style",{children:`
        .charts-panel {
          background: rgba(20, 20, 30, 0.95);
          padding: 1.5rem;
          border-radius: 12px;
          color: #fff;
          height: 100%;
          overflow-y: auto;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .finger-selector {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .finger-selector label {
          color: #95a5a6;
          font-weight: 500;
        }

        .finger-selector select {
          padding: 0.5rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 6px;
          color: white;
          font-size: 0.9rem;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        .chart-container {
          background: rgba(255, 255, 255, 0.03);
          padding: 1.5rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .chart-container h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
          color: #3498db;
          font-weight: 600;
        }

        .metrics-summary {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .metric {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 6px;
        }

        .metric span:first-child {
          color: #95a5a6;
          font-size: 0.85rem;
        }

        .metric span:last-child {
          color: #fff;
          font-weight: 600;
          font-size: 0.9rem;
        }

        @media (min-width: 1400px) {
          .charts-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `})]})}export{I as default};
//# sourceMappingURL=ChartsPanel-eP0My94f.js.map
