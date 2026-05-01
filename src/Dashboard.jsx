import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ScatterChart, Scatter, CartesianGrid, Legend, LineChart, Line, ReferenceLine } from "recharts";

const DATA = [
  {emp:1,name:"Devon Park",mgr:"Derek Hoffman",tenure:0.7,q:[null,null,null,null,null,null,null,null,1.68,1.58,1.04,1.64,0.79],l4:1.26,l8:1.35},
  {emp:2,name:"Alex Larsen",mgr:"Nina Patel",tenure:4.2,q:[null,null,null,null,null,1.24,1.59,1.76,1.43,0.99,1.15,0.98,1.16],l4:1.07,l8:1.29},
  {emp:3,name:"Taylor Stone",mgr:"Yuki Tanaka",tenure:0.9,q:[null,null,null,null,null,null,null,null,null,null,1.37,1.52,0.61],l4:1.17,l8:1.17},
  {emp:4,name:"Luca Torres",mgr:"Nina Patel",tenure:0.7,q:[null,null,null,null,null,null,null,null,1.5,1.15,1.04,1.72,1.37],l4:1.32,l8:1.36},
  {emp:5,name:"Shay Knox",mgr:"Marcus Sterling",tenure:0.8,q:[null,null,null,null,null,null,null,null,null,null,0.57,0.19,1.24],l4:0.67,l8:0.67},
  {emp:6,name:"Logan Berg",mgr:"Sarah Mitchell",tenure:3.6,q:[null,null,null,null,0.07,0.5,0.4,0.29,0.61,0.35,0.13,0.87,0.49],l4:0.46,l8:0.46},
  {emp:7,name:"Wren Fong",mgr:"Priya Nakamura",tenure:4.1,q:[null,null,0.72,0.11,0,0.64,0.36,0.08,0.54,0.56,0.9,0.76,1.19],l4:0.85,l8:0.63},
  {emp:8,name:"Kit Gil",mgr:"James Calloway",tenure:13.4,q:[0.35,0.41,0.69,0.41,0.7,0.63,0.51,2.2,0.34,0.86,0.7,0,1.06],l4:0.66,l8:0.79},
  {emp:9,name:"Sol Hart",mgr:"Sarah Mitchell",tenure:3.6,q:[null,null,null,0,0.1,0.02,0,0,0,0.06,0.5,0.54,0.49],l4:0.4,l8:0.2},
  {emp:10,name:"Quinn Johansson",mgr:"Yuki Tanaka",tenure:3.9,q:[null,null,null,0,0.56,0.3,0.24,0.26,0.49,0.41,0.06,0,0.46],l4:0.23,l8:0.28},
  {emp:11,name:"Kendall Yeh",mgr:"James Calloway",tenure:0.9,q:[null,null,null,null,null,null,null,null,null,null,2.5,0.47,0.95],l4:1.31,l8:1.31},
  {emp:12,name:"Harlow Ray",mgr:"Lena Bergstrom",tenure:1.9,q:[null,null,null,null,null,null,0.41,0.37,0.72,1.33,0.8,1.48,1.37],l4:1.25,l8:0.93},
  {emp:13,name:"Pax Beck",mgr:"Tom Reeves",tenure:5.6,q:[0.94,1.07,0.9,0.95,0.93,0.49,0.91,1.33,0.38,1.02,0.86,1.19,1.12],l4:1.05,l8:0.91},
  {emp:14,name:"Corey Hale",mgr:"Nina Patel",tenure:11.2,q:[0.9,1.1,1.5,1.2,1.59,1.62,0.86,1.24,2.62,1.29,1.48,1.35,0.84],l4:1.24,l8:1.41},
  {emp:15,name:"Flynn Rao",mgr:"Nina Patel",tenure:0.9,q:[null,null,null,null,null,null,null,null,null,0.55,1.12,0.78,3.12],l4:1.39,l8:1.39},
  {emp:16,name:"Jordan Holt",mgr:"James Calloway",tenure:6.1,q:[0.37,0.43,0.23,0.14,0,0.5,0.51,0.57,0.88,0.22,0.47,1.39,1.26],l4:0.83,l8:0.72},
  {emp:17,name:"Jules Kimura",mgr:"Marcus Sterling",tenure:2.1,q:[null,null,null,null,null,null,0,0.03,0.35,0,0.23,0,0.13],l4:0.09,l8:0.11},
  {emp:18,name:"Phoenix Torres",mgr:"James Calloway",tenure:1.4,q:[null,null,null,null,null,null,1.05,0.78,0.28,0.41,0,0,0.58],l4:0.25,l8:0.44},
  {emp:19,name:"Ellis Ikeda",mgr:"Omar Khoury",tenure:4.8,q:[null,null,null,0.77,0.84,0.58,0.61,1.2,0.9,2.85,1.03,0.35,1.05],l4:1.32,l8:1.07},
  {emp:20,name:"Milan Russo",mgr:"Yuki Tanaka",tenure:0.9,q:[null,null,null,null,null,null,null,null,null,0.09,0.29,0.55,2.94],l4:0.97,l8:0.97},
  {emp:21,name:"Avery Andersen",mgr:"Priya Nakamura",tenure:6.0,q:[0.05,2.82,0,0.82,0.41,0.49,0.41,0.39,0.09,1.47,0.19,1.09,0.7],l4:0.86,l8:0.6},
  {emp:22,name:"Parker Lindqvist",mgr:"Elena Voss",tenure:10.2,q:[1.45,0.15,0.54,0.37,0.32,0.42,0.39,0.53,0,0,0,0.12,0.62],l4:0.18,l8:0.26},
  {emp:23,name:"Reese Volkov",mgr:"James Calloway",tenure:0.7,q:[null,null,null,null,null,null,null,null,null,null,0.74,1.38,0.66],l4:0.93,l8:0.93},
  {emp:24,name:"Dallas Nguyen",mgr:"Derek Hoffman",tenure:7.3,q:[1.36,0.84,1.31,2.26,0.71,0.63,1.25,0.51,1.04,0.84,1.25,1.05,1.54],l4:1.17,l8:1.01},
  {emp:25,name:"River Pope",mgr:"Yuki Tanaka",tenure:4.0,q:[null,null,0.72,0.57,0.42,0.84,0.94,1.41,0.98,1.04,0.88,0.49,0.9],l4:0.83,l8:0.93},
  {emp:26,name:"Harper Diaz",mgr:"Sarah Mitchell",tenure:13.6,q:[1.21,0.32,1.36,1.08,0.96,0.73,1.09,0.57,0.58,1.01,0.82,4.27,0.95],l4:1.76,l8:1.25},
  {emp:27,name:"Tatum Weber",mgr:"Nina Patel",tenure:1.1,q:[null,null,null,null,null,null,0.66,1.21,1.18,0.89,0.91,0.96,1.29],l4:1.01,l8:1.01},
  {emp:28,name:"Arden Okafor",mgr:"Priya Nakamura",tenure:4.9,q:[null,null,1.25,0.45,3.01,0.86,0.87,1.09,1.11,1.1,0.89,1.02,1.18],l4:1.05,l8:1.02},
  {emp:29,name:"Bellamy Tanaka",mgr:"Marcus Sterling",tenure:7.8,q:[0.81,1.29,1.16,0.79,1.07,0.77,0.14,0.65,0.67,0.58,0.83,1.11,0.73],l4:0.81,l8:0.69},
  {emp:30,name:"Micah Costa",mgr:"Omar Khoury",tenure:12.0,q:[1.55,0.37,0.5,0.72,1.03,0.46,0.68,0.63,1.05,0.85,0.91,2.76,0.63],l4:1.29,l8:1.0},
  {emp:31,name:"Peyton Stein",mgr:"Victor Russo",tenure:11.3,q:[1.01,0.89,1.04,4.7,1.09,0.32,0.42,1.02,0.22,0.81,1.09,0.71,0.96],l4:0.89,l8:0.69},
  {emp:32,name:"Ira Petrov",mgr:"Derek Hoffman",tenure:3.5,q:[null,null,null,null,0.84,0.4,1.57,0.02,0.04,0,0,0,0.85],l4:0.21,l8:0.36},
  {emp:33,name:"Cameron Reeves",mgr:"Rafael Mendez",tenure:1.2,q:[null,null,null,null,1.57,1.63,1.06,1.69,1.15,1.36,1.44,1.13,1.38],l4:1.33,l8:1.35},
  {emp:34,name:"Rowan Dunn",mgr:"Sarah Mitchell",tenure:5.7,q:[1.18,0.74,1.24,0.88,0.81,0.67,1.45,0.81,1.18,1.3,0.66,0.72,0.55],l4:0.81,l8:0.92},
  {emp:35,name:"Nico Nash",mgr:"Yuki Tanaka",tenure:1.2,q:[null,null,null,null,null,null,null,2.62,1.42,0.99,1.65,0.99,2.59],l4:1.55,l8:1.71},
  {emp:36,name:"Grey Walsh",mgr:"Rafael Mendez",tenure:4.8,q:[null,null,null,0.62,0.13,0.78,0.15,0,0.41,1.44,0.6,0.02,0],l4:0.52,l8:0.42},
  {emp:37,name:"Cruz Novak",mgr:"Tom Reeves",tenure:3.2,q:[null,null,null,0.71,1.34,0.36,1.0,0.99,1.01,1.02,1.45,0.8,0.75],l4:1.0,l8:0.92},
  {emp:38,name:"Spencer Barrett",mgr:"Elena Voss",tenure:4.7,q:[null,null,0.82,0.6,0.48,0.45,0.35,0.29,0.88,0.72,0.33,0.42,0.36],l4:0.46,l8:0.47},
  {emp:39,name:"Justice Cruz",mgr:"Nina Patel",tenure:0.7,q:[null,null,null,null,null,null,null,null,null,null,1.23,1.07,0.89],l4:1.06,l8:1.06},
  {emp:40,name:"Raine Gates",mgr:"Omar Khoury",tenure:8.9,q:[0.88,0.43,0,0.98,0,0.6,0,0.15,0.11,0,0,0.3,0.15],l4:0.11,l8:0.16},
  {emp:41,name:"Lennon Sato",mgr:"Tom Reeves",tenure:10.5,q:[0.81,1.24,0.74,0.71,1.04,1.01,1.34,3.38,1.95,1.19,0.79,1.93,1.68],l4:1.4,l8:1.66},
  {emp:42,name:"Blake Ortiz",mgr:"Sarah Mitchell",tenure:3.2,q:[null,null,null,null,0.78,0.12,0.96,0.24,1.04,0.73,1.09,1.19,1.17],l4:1.04,l8:0.82},
  {emp:43,name:"Riley Bai",mgr:"Lena Bergstrom",tenure:0.9,q:[null,null,null,null,null,null,null,null,null,1.28,0.79,1.12,0.75],l4:0.99,l8:0.99},
  {emp:44,name:"Eden Khoury",mgr:"Omar Khoury",tenure:3.7,q:[null,null,0.39,0.32,0,0.36,0.28,0,0.79,0.07,0.24,0.53,0.29],l4:0.28,l8:0.32},
  {emp:45,name:"Jamie Flynn",mgr:"Lena Bergstrom",tenure:2.4,q:[null,null,null,null,null,null,null,null,1.58,1.45,4.59,1.0,1.39],l4:2.11,l8:2.0},
  {emp:46,name:"Lane Dupont",mgr:"Rafael Mendez",tenure:1.6,q:[null,null,null,null,null,null,null,0.91,0.97,1.29,1.01,0.82,0.76],l4:0.97,l8:0.96},
  {emp:47,name:"Morgan Bergman",mgr:"Derek Hoffman",tenure:0.9,q:[null,null,null,null,null,null,null,null,null,1.22,0.8,0.95,0.83],l4:0.95,l8:0.95},
  {emp:48,name:"Ash Santos",mgr:"Priya Nakamura",tenure:4.9,q:[null,null,null,null,null,1.69,1.63,1.91,1.29,1.75,1.61,1.24,2.03],l4:1.66,l8:1.64},
  {emp:49,name:"Casey Cole",mgr:"Elena Voss",tenure:5.2,q:[1.39,0.9,0.59,1.55,1.08,0.99,0.73,1.12,1.02,1.33,1.19,0.77,0.64],l4:0.98,l8:0.97},
  {emp:50,name:"Zion Lee",mgr:"Elena Voss",tenure:4.2,q:[null,null,null,0.15,0,0.46,1.42,0.49,0.73,0.13,0.09,0,0.15],l4:0.09,l8:0.43},
  {emp:51,name:"Teagan Moreno",mgr:"Elena Voss",tenure:0.9,q:[null,null,null,null,null,null,null,null,null,null,0,0.71,0.48],l4:0.4,l8:0.4},
  {emp:52,name:"Noel Shah",mgr:"Tom Reeves",tenure:3.4,q:[null,null,null,0.28,1.04,0.42,0.44,0.7,1.26,0.87,0.51,1.12,1.14],l4:0.91,l8:0.81},
  {emp:53,name:"Drew Nakamura",mgr:"Victor Russo",tenure:1.2,q:[null,null,null,null,0.58,1.22,1.32,0.87,1.29,0.85,0.68,0.8,1.53],l4:0.97,l8:1.07},
  {emp:54,name:"Marley Lane",mgr:"Rafael Mendez",tenure:1.6,q:[null,null,null,null,null,null,null,1.65,1.89,0.9,1.07,1.6,1.45],l4:1.26,l8:1.43},
  {emp:55,name:"Oakley Orozco",mgr:"Marcus Sterling",tenure:4.1,q:[null,null,null,null,null,0.03,0.28,0.87,0.18,0.65,0.45,0.36,0.03],l4:0.37,l8:0.36},
  {emp:56,name:"Briar Roth",mgr:"Priya Nakamura",tenure:3.0,q:[null,null,null,null,null,0.66,0.59,0.42,0.26,0.51,0.73,0.24,0.36],l4:0.46,l8:0.47},
  {emp:57,name:"Finley Choi",mgr:"Diane Cho",tenure:10.1,q:[0.16,2.31,0.67,0.95,0.95,1.17,1.0,1.23,0.89,0.6,0.21,3.29,0.95],l4:1.26,l8:1.17},
  {emp:58,name:"Charlie Ansari",mgr:"Lena Bergstrom",tenure:10.3,q:[1.19,0.83,1.69,0.82,1.17,2.91,1.12,0.65,1.09,1.41,1.29,4.12,5.05],l4:2.97,l8:2.21},
  {emp:59,name:"Jesse Tran",mgr:"Sarah Mitchell",tenure:6.1,q:[0.67,0.87,0.7,0.16,0.23,0.5,0.93,0.35,0.53,0.61,0.27,0,0.88],l4:0.44,l8:0.51},
  {emp:60,name:"Skyler Wells",mgr:"Sarah Mitchell",tenure:7.6,q:[0,0.07,0.3,0,0,0.32,0.54,0,0.93,0.32,0,0,0],l4:0.08,l8:0.26},
  {emp:61,name:"Sage Lam",mgr:"Sarah Mitchell",tenure:12.1,q:[0.31,0,0.45,0.35,0.54,0.49,0.59,0.4,0.23,0.5,0.85,0,0.56],l4:0.48,l8:0.45},
  {emp:62,name:"Val Chen",mgr:"Derek Hoffman",tenure:1.6,q:[null,null,null,null,0.48,0.53,0.22,0,0.14,0,1.07,0.19,0.02],l4:0.32,l8:0.27},
  {emp:63,name:"Onyx Malik",mgr:"Marcus Sterling",tenure:1.8,q:[null,null,null,null,null,null,1.01,0,0.39,0.98,0.7,0.89,1.07],l4:0.91,l8:0.72},
  {emp:64,name:"Hayden Kovacs",mgr:"Tom Reeves",tenure:13.1,q:[1.31,3.29,0.69,1.11,1.19,2.58,0.58,0.59,1.41,3.75,0.97,1.19,0.14],l4:1.51,l8:1.4},
  {emp:65,name:"Dakota Fox",mgr:"Tom Reeves",tenure:3.6,q:[null,null,null,null,null,0.44,0.22,0.06,0.62,0.58,0.42,0.4,0.6],l4:0.5,l8:0.42},
  {emp:66,name:"Rory Reed",mgr:"Nina Patel",tenure:5.6,q:[1.38,1.15,0.99,1.47,0.93,1.0,1.4,1.11,1.19,1.39,1.47,0.98,1.69],l4:1.38,l8:1.28},
  {emp:67,name:"Frankie Deng",mgr:"Derek Hoffman",tenure:12.9,q:[0,0.8,0,0.54,0.18,0,0.12,0,0.16,0.56,0.09,0.65,0],l4:0.33,l8:0.2},
  {emp:68,name:"Palmer Frey",mgr:"Priya Nakamura",tenure:0.8,q:[null,null,null,null,null,null,null,null,null,null,0.72,0.86,0.9],l4:0.83,l8:0.83},
  {emp:69,name:"Sterling Voss",mgr:"Marcus Sterling",tenure:1.0,q:[null,null,null,null,null,null,null,null,0.61,0.59,0.94,0.61,0.33],l4:0.62,l8:0.62},
  {emp:70,name:"Emery Gill",mgr:"Sarah Mitchell",tenure:1.9,q:[null,null,null,null,null,null,null,null,0.47,0.36,1.05,0.81,0.19],l4:0.6,l8:0.58},
  {emp:71,name:"Robin Pham",mgr:"Tom Reeves",tenure:10.4,q:[0.6,0.72,1.18,1.07,0.57,1.04,0.64,0.47,0.87,0.89,0.8,0.2,0],l4:0.47,l8:0.61},
];

const Q_LABELS = ["Q1'23","Q2'23","Q3'23","Q4'23","Q1'24","Q2'24","Q3'24","Q4'24","Q1'25","Q2'25","Q3'25","Q4'25","Q1'26"];
const cohortFn = (t) => t<=1?"0-1yr":t<=3?"1-3yr":t<=5?"3-5yr":"5+yr";
const fmt = (v) => v==null?"-":`${Math.round(v*100)}%`;
const fmtN = (v) => Math.round(v*100);
const TABS = ["Exception Report","Rankings","Cohort Analysis","Manager View","Trend Lines","Action Items"];
const RED = "#E74C3C", GREEN = "#27AE60", GOLD = "#F1C40F", BLUE = "#3498DB", BG = "#0F1923", CARD = "#162635", BORDER = "#1E3A52", MUTED = "#7F8C8D", WHITE = "#ECF0F1";

const Tag = ({color, children}) => <span style={{background:color+"22",color,fontSize:11,fontWeight:600,padding:"2px 8px",borderRadius:4,marginLeft:4,whiteSpace:"nowrap"}}>{children}</span>;
const Card = ({title, children, accent}) => <div style={{background:CARD,borderRadius:10,padding:"18px 20px",marginBottom:14,borderLeft:`3px solid ${accent||BLUE}`}}>{title && <div style={{fontWeight:700,fontSize:14,color:WHITE,marginBottom:10}}>{title}</div>}{children}</div>;
const Metric = ({label, value, sub, color}) => <div style={{textAlign:"center",padding:"10px 16px"}}><div style={{fontSize:11,color:MUTED,textTransform:"uppercase",letterSpacing:1}}>{label}</div><div style={{fontSize:28,fontWeight:800,color:color||WHITE,marginTop:2}}>{value}</div>{sub && <div style={{fontSize:11,color:MUTED,marginTop:2}}>{sub}</div>}</div>;

export default function Dashboard() {
  const [tab, setTab] = useState(0);
  const [selectedMgr, setSelectedMgr] = useState("All");
  const [selectedRep, setSelectedRep] = useState(null);

  const enriched = useMemo(() => DATA.map(d => {
    const q1_26 = d.q[12], delta = q1_26 - d.l4;
    const vals = d.q.filter(v=>v!==null);
    const vol = vals.length>=4 ? Math.sqrt(vals.reduce((s,v)=>s+(v-vals.reduce((a,b)=>a+b,0)/vals.length)**2,0)/vals.length):null;
    const h1_25 = [d.q[8],d.q[9]].filter(v=>v!==null), h2_25 = [d.q[10],d.q[11]].filter(v=>v!==null);
    const h1avg = h1_25.length?h1_25.reduce((a,b)=>a+b,0)/h1_25.length:null;
    const h2avg = h2_25.length?h2_25.reduce((a,b)=>a+b,0)/h2_25.length:null;
    return {...d, q1_26, delta, vol, cohort:cohortFn(d.tenure), h1avg, h2avg, momentum:d.l4-d.l8};
  }),[]);

  const managers = useMemo(()=>["All",...[...new Set(enriched.map(d=>d.mgr))].sort()],[enriched]);
  const filtered = selectedMgr==="All"?enriched:enriched.filter(d=>d.mgr===selectedMgr);
  const orgQ1 = enriched.reduce((s,d)=>s+d.q1_26,0)/enriched.length;
  const orgL4 = enriched.reduce((s,d)=>s+d.l4,0)/enriched.length;
  const above100 = enriched.filter(d=>d.q1_26>=1.0).length;
  const below50 = enriched.filter(d=>d.q1_26<0.5).length;
  const bigDown = enriched.filter(d=>d.delta<-0.5).sort((a,b)=>a.delta-b.delta).slice(0,5);
  const bigUp = enriched.filter(d=>d.delta>0.5).sort((a,b)=>b.delta-a.delta).slice(0,5);

  const mgrStats = useMemo(()=>{
    const m = {};
    enriched.forEach(d=>{if(!m[d.mgr])m[d.mgr]={reps:[],s1:0,s4:0,s8:0};m[d.mgr].reps.push(d);m[d.mgr].s1+=d.q1_26;m[d.mgr].s4+=d.l4;m[d.mgr].s8+=d.l8;});
    return Object.entries(m).map(([name,v])=>({name,n:v.reps.length,q1_avg:v.s1/v.reps.length,l4_avg:v.s4/v.reps.length,l8_avg:v.s8/v.reps.length,reps:v.reps})).sort((a,b)=>b.q1_avg-a.q1_avg);
  },[enriched]);

  const worstMgr = useMemo(()=>mgrStats.filter(m=>m.n>=2).sort((a,b)=>a.q1_avg-b.q1_avg)[0],[mgrStats]);
  const accelerators = useMemo(()=>enriched.filter(d=>d.q1_26>1.1&&d.delta>0.3).sort((a,b)=>b.delta-a.delta).slice(0,4),[enriched]);
  const weakVetTeams = useMemo(()=>mgrStats.filter(m=>m.n>=2&&m.q1_avg<0.5).sort((a,b)=>a.q1_avg-b.q1_avg).slice(0,2),[mgrStats]);

  const renderRepDetail = () => {
    if(!selectedRep) return null;
    const r = enriched.find(d=>d.emp===selectedRep);
    if(!r) return null;
    const lineData = Q_LABELS.map((label,i)=>({name:label,val:r.q[i]!==null?fmtN(r.q[i]):null})).filter(d=>d.val!==null);
    return (
      <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.8)",zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={()=>setSelectedRep(null)}>
        <div style={{background:BG,borderRadius:14,padding:24,maxWidth:680,width:"100%",border:`1px solid ${BORDER}`,maxHeight:"90vh",overflow:"auto"}} onClick={e=>e.stopPropagation()}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div><div style={{fontSize:20,fontWeight:800,color:WHITE}}>{r.name}</div><div style={{fontSize:12,color:MUTED}}>Manager: {r.mgr} · Tenure: {r.tenure}yr · Cohort: {r.cohort}</div></div>
            <button onClick={()=>setSelectedRep(null)} style={{background:"none",border:"none",color:MUTED,fontSize:24,cursor:"pointer"}}>×</button>
          </div>
          <div style={{display:"flex",gap:20,marginBottom:16,flexWrap:"wrap"}}>
            <Metric label="Q1 2026" value={fmt(r.q1_26)} color={r.q1_26>=1?GREEN:r.q1_26>=.7?GOLD:RED}/>
            <Metric label="4Q Avg" value={fmt(r.l4)} color={r.l4>=1?GREEN:r.l4>=.7?GOLD:RED}/>
            <Metric label="8Q Avg" value={fmt(r.l8)} color={r.l8>=1?GREEN:r.l8>=.7?GOLD:RED}/>
            <Metric label="Q1 vs 4Q" value={`${r.delta>0?"+":""}${fmtN(r.delta)}pp`} color={r.delta>0?GREEN:RED}/>
          </div>
          <div style={{height:220}}>
            <ResponsiveContainer><LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/><XAxis dataKey="name" tick={{fontSize:10,fill:MUTED}} interval={0} angle={-45} textAnchor="end" height={50}/><YAxis tick={{fontSize:10,fill:MUTED}} tickFormatter={v=>v+"%"}/>
              <Tooltip formatter={v=>v+"%"} contentStyle={{background:CARD,border:`1px solid ${BORDER}`,borderRadius:6,color:WHITE,fontSize:12}}/>
              <ReferenceLine y={100} stroke={GREEN} strokeDasharray="5 5" strokeOpacity={0.5}/><Line type="monotone" dataKey="val" stroke={BLUE} strokeWidth={2.5} dot={{r:4,fill:BLUE}}/>
            </LineChart></ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  const RepRow = ({r, showDelta=true}) => (
    <div onClick={()=>setSelectedRep(r.emp)} style={{display:"grid",gridTemplateColumns:"1fr 60px 60px 60px 70px 60px",gap:4,padding:"7px 10px",borderBottom:`1px solid ${BORDER}22`,cursor:"pointer",fontSize:12,alignItems:"center",borderRadius:4}} onMouseEnter={e=>e.currentTarget.style.background=BORDER+"44"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
      <div><span style={{color:WHITE,fontWeight:600}}>{r.name}</span><span style={{color:MUTED,marginLeft:6,fontSize:10}}>{r.mgr}</span></div>
      <div style={{color:r.q1_26>=1?GREEN:r.q1_26>=.7?GOLD:RED,fontWeight:700,textAlign:"right"}}>{fmt(r.q1_26)}</div>
      <div style={{color:MUTED,textAlign:"right"}}>{fmt(r.l4)}</div>
      <div style={{color:MUTED,textAlign:"right"}}>{fmt(r.l8)}</div>
      {showDelta && <div style={{color:r.delta>0?GREEN:r.delta<-0.1?RED:MUTED,fontWeight:600,textAlign:"right"}}>{r.delta>0?"+":""}{fmtN(r.delta)}pp</div>}
      <div style={{color:MUTED,textAlign:"right"}}>{r.tenure}yr</div>
    </div>
  );
  const RepHeader = ({showDelta=true}) => (
    <div style={{display:"grid",gridTemplateColumns:"1fr 60px 60px 60px 70px 60px",gap:4,padding:"5px 10px",fontSize:10,color:MUTED,textTransform:"uppercase",letterSpacing:.5,borderBottom:`1px solid ${BORDER}`}}>
      <div>Rep / Manager</div><div style={{textAlign:"right"}}>Q1'26</div><div style={{textAlign:"right"}}>4Q</div><div style={{textAlign:"right"}}>8Q</div>{showDelta&&<div style={{textAlign:"right"}}>Δ</div>}<div style={{textAlign:"right"}}>Tenure</div>
    </div>
  );

  return (
    <div style={{fontFamily:"'IBM Plex Sans','SF Pro Display',system-ui,sans-serif",background:BG,color:WHITE,minHeight:"100vh",padding:"16px 20px"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700;800&display=swap');`}</style>
      <div style={{marginBottom:20}}>
        <div style={{fontSize:10,color:BLUE,textTransform:"uppercase",letterSpacing:2,fontWeight:700}}>Sales Intelligence</div>
        <div style={{fontSize:22,fontWeight:800,color:WHITE,marginTop:2}}>Q1 2026 Attainment Analysis</div>
        <div style={{fontSize:12,color:MUTED}}>71 reps · {managers.length-1} managers · 13 quarters tracked · <span style={{color:GOLD,fontStyle:"italic"}}>Sample Data</span></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:10,marginBottom:18}}>
        {[{l:"Org Q1'26 Avg",v:fmt(orgQ1),c:orgQ1>=.8?GOLD:RED},{l:"Org 4Q Avg",v:fmt(orgL4),c:GOLD},{l:"Above 100%",v:above100,c:GREEN,s:`of ${enriched.length}`},{l:"Below 50%",v:below50,c:RED,s:`of ${enriched.length}`}].map((m,i)=>(
          <div key={i} style={{background:CARD,borderRadius:8,padding:"12px 14px",textAlign:"center"}}>
            <div style={{fontSize:10,color:MUTED,textTransform:"uppercase",letterSpacing:.8}}>{m.l}</div>
            <div style={{fontSize:24,fontWeight:800,color:m.c,marginTop:2}}>{m.v}</div>
            {m.s&&<div style={{fontSize:10,color:MUTED}}>{m.s}</div>}
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:4,marginBottom:18,overflowX:"auto",paddingBottom:4}}>
        {TABS.map((t,i)=><button key={i} onClick={()=>setTab(i)} style={{background:tab===i?BLUE:CARD,color:tab===i?WHITE:MUTED,border:"none",padding:"8px 16px",borderRadius:6,fontSize:12,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",transition:"all .2s"}}>{t}</button>)}
      </div>

      {tab===0 && <div>
        <Card title="🔴 Critical Downswings — Q1 2026 vs 4Q Average" accent={RED}>
          <div style={{fontSize:12,color:MUTED,marginBottom:10}}>Reps who cratered &gt;50pp below their trailing 4-quarter average.</div>
          <RepHeader/>{bigDown.map(r=><RepRow key={r.emp} r={r}/>)}
        </Card>
        <Card title="🟢 Breakout Performances — Q1 2026 vs 4Q Average" accent={GREEN}>
          <div style={{fontSize:12,color:MUTED,marginBottom:10}}>Reps who surged &gt;50pp above their trailing average.</div>
          <RepHeader/>{bigUp.map(r=><RepRow key={r.emp} r={r}/>)}
        </Card>
        {worstMgr && <Card title={`⚠️ ${worstMgr.name}'s Team — Lowest Manager Average`} accent={RED}>
          <div style={{fontSize:12,color:MUTED,marginBottom:10}}>Team of {worstMgr.n} averaging {fmt(worstMgr.q1_avg)} in Q1 2026 — lowest team output in the org.</div>
          <RepHeader showDelta={false}/>{enriched.filter(d=>d.mgr===worstMgr.name).sort((a,b)=>a.q1_26-b.q1_26).map(r=><RepRow key={r.emp} r={r} showDelta={false}/>)}
        </Card>}
        <Card title="📉 Consecutive Underperformance — 3+ Quarters Below Own Average" accent={GOLD}>
          <div style={{fontSize:12,color:MUTED,marginBottom:10}}>Reps in a sustained slide below their own trailing average.</div>
          <RepHeader/>{enriched.filter(d=>{const rc=[d.q[9],d.q[10],d.q[11],d.q[12]].filter(v=>v!==null);return rc.length>=3&&rc.slice(-3).every(v=>v<d.l4);}).sort((a,b)=>a.q1_26-b.q1_26).map(r=><RepRow key={r.emp} r={r}/>)}
        </Card>
        <Card title="🆕 New Hire Watch — ≤1yr Tenure" accent={BLUE}>
          <div style={{fontSize:12,color:MUTED,marginBottom:10}}>New hires sorted by Q1 performance.</div>
          <RepHeader/>{enriched.filter(d=>d.tenure<=1).sort((a,b)=>b.q1_26-a.q1_26).map(r=><RepRow key={r.emp} r={r}/>)}
        </Card>
      </div>}

      {tab===1 && <div>
        <Card title="Top 10 — Last 4Q Average" accent={GREEN}>
          <RepHeader showDelta={false}/>{[...enriched].sort((a,b)=>b.l4-a.l4).slice(0,10).map((r,i)=><div key={r.emp} style={{display:"flex",alignItems:"center"}}><span style={{color:GOLD,fontWeight:800,fontSize:14,width:26,textAlign:"center"}}>{i+1}</span><div style={{flex:1}}><RepRow r={r} showDelta={false}/></div></div>)}
        </Card>
        <Card title="Bottom 10 — Last 4Q Average" accent={RED}>
          <RepHeader showDelta={false}/>{[...enriched].sort((a,b)=>a.l4-b.l4).slice(0,10).map((r,i)=><div key={r.emp} style={{display:"flex",alignItems:"center"}}><span style={{color:RED,fontWeight:800,fontSize:14,width:26,textAlign:"center"}}>{i+1}</span><div style={{flex:1}}><RepRow r={r} showDelta={false}/></div></div>)}
        </Card>
        <Card title="Q1 2026 Over-Quota Performers (>110%)" accent={GREEN}>
          <div style={{height:280}}><ResponsiveContainer><BarChart data={enriched.filter(d=>d.q1_26>1.1).sort((a,b)=>b.q1_26-a.q1_26).map(d=>({name:d.name.split(" ")[0],val:fmtN(d.q1_26),full:d.name}))}>
            <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/><XAxis dataKey="name" tick={{fontSize:9,fill:MUTED}} angle={-45} textAnchor="end" height={60}/><YAxis tick={{fontSize:10,fill:MUTED}} tickFormatter={v=>v+"%"}/>
            <Tooltip content={({active,payload})=>active&&payload?.[0]?<div style={{background:CARD,border:`1px solid ${BORDER}`,padding:"8px 12px",borderRadius:6,fontSize:12,color:WHITE}}><div style={{fontWeight:700}}>{payload[0].payload.full}</div><div style={{color:GREEN}}>{payload[0].value}%</div></div>:null}/>
            <ReferenceLine y={100} stroke={GOLD} strokeDasharray="5 5"/><Bar dataKey="val" radius={[4,4,0,0]}>{enriched.filter(d=>d.q1_26>1.1).sort((a,b)=>b.q1_26-a.q1_26).map((_,i)=><Cell key={i} fill={i<3?"#27AE60":"#2ECC71"}/>)}</Bar>
          </BarChart></ResponsiveContainer></div>
        </Card>
      </div>}

      {tab===2 && <div>
        <Card title="Attainment by Tenure Cohort" accent={BLUE}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:16}}>
            {["0-1yr","1-3yr","3-5yr","5+yr"].map(c=>{const reps=enriched.filter(d=>d.cohort===c);const avg=reps.reduce((s,d)=>s+d.q1_26,0)/reps.length;const l4=reps.reduce((s,d)=>s+d.l4,0)/reps.length;const pct=reps.filter(d=>d.q1_26>=1).length/reps.length;return(
              <div key={c} style={{background:BG,borderRadius:8,padding:14,textAlign:"center",border:`1px solid ${BORDER}`}}>
                <div style={{fontSize:16,fontWeight:800,color:BLUE}}>{c}</div><div style={{fontSize:11,color:MUTED}}>{reps.length} reps</div>
                <div style={{marginTop:10}}><div style={{fontSize:10,color:MUTED}}>Q1'26</div><div style={{fontSize:20,fontWeight:700,color:avg>=.8?GREEN:avg>=.6?GOLD:RED}}>{fmt(avg)}</div></div>
                <div style={{marginTop:6}}><div style={{fontSize:10,color:MUTED}}>4Q Avg</div><div style={{fontSize:16,fontWeight:600,color:MUTED}}>{fmt(l4)}</div></div>
                <div style={{marginTop:6}}><div style={{fontSize:10,color:MUTED}}>Hit Rate</div><div style={{fontSize:14,fontWeight:600,color:pct>=.3?GREEN:RED}}>{Math.round(pct*100)}%</div></div>
              </div>);})}
          </div>
          <div style={{fontSize:12,color:MUTED,lineHeight:1.6}}><strong style={{color:GOLD}}>Tenure curve insight:</strong> Compare cohort hit rates above. Look for the peak productivity window and watch for decline signals in the 5+yr segment.</div>
        </Card>
        <Card title="Tenure vs Q1 2026 Attainment" accent={GOLD}>
          <div style={{height:280}}><ResponsiveContainer><ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/><XAxis dataKey="tenure" tick={{fontSize:10,fill:MUTED}} label={{value:"Tenure (yrs)",position:"insideBottom",offset:-5,fontSize:10,fill:MUTED}}/><YAxis dataKey="q1" tick={{fontSize:10,fill:MUTED}} tickFormatter={v=>v+"%"}/>
            <Tooltip content={({active,payload})=>active&&payload?.[0]?<div style={{background:CARD,border:`1px solid ${BORDER}`,padding:"8px 12px",borderRadius:6,fontSize:12,color:WHITE}}><div style={{fontWeight:700}}>{payload[0].payload.name}</div><div>Tenure: {payload[0].payload.tenure}yr · Q1: {payload[0].payload.q1}%</div></div>:null}/>
            <ReferenceLine y={100} stroke={GREEN} strokeDasharray="5 5" strokeOpacity={0.4}/><Scatter data={enriched.map(d=>({name:d.name,tenure:d.tenure,q1:fmtN(d.q1_26)}))} fill={BLUE} fillOpacity={0.7} r={5}/>
          </ScatterChart></ResponsiveContainer></div>
        </Card>
      </div>}

      {tab===3 && <div>
        <div style={{marginBottom:14}}><select value={selectedMgr} onChange={e=>setSelectedMgr(e.target.value)} style={{background:CARD,color:WHITE,border:`1px solid ${BORDER}`,borderRadius:6,padding:"8px 12px",fontSize:12,cursor:"pointer"}}>{managers.map(m=><option key={m} value={m}>{m}{m!=="All"?` (${enriched.filter(d=>d.mgr===m).length})`:""}</option>)}</select></div>
        <Card title="Manager Ranking — Q1 2026 Team Average" accent={BLUE}>
          <div style={{height:360}}><ResponsiveContainer><BarChart data={mgrStats.map(m=>({name:m.name,q1:fmtN(m.q1_avg),n:m.n}))} layout="vertical" margin={{left:120}}>
            <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/><XAxis type="number" tick={{fontSize:10,fill:MUTED}} tickFormatter={v=>v+"%"}/><YAxis type="category" dataKey="name" tick={{fontSize:10,fill:MUTED}} width={110}/>
            <Tooltip formatter={v=>v+"%"} contentStyle={{background:CARD,border:`1px solid ${BORDER}`,borderRadius:6,color:WHITE,fontSize:12}}/>
            <ReferenceLine x={fmtN(orgQ1)} stroke={GOLD} strokeDasharray="5 5" label={{value:"Org Avg",fill:GOLD,fontSize:10}}/>
            <Bar dataKey="q1" name="Q1'26 Avg" radius={[0,4,4,0]}>{mgrStats.map((m,i)=><Cell key={i} fill={m.q1_avg>=.8?GREEN:m.q1_avg>=.5?GOLD:RED}/>)}</Bar>
          </BarChart></ResponsiveContainer></div>
        </Card>
        <Card title="Team Detail" accent={BLUE}><RepHeader/>{filtered.sort((a,b)=>b.q1_26-a.q1_26).map(r=><RepRow key={r.emp} r={r}/>)}</Card>
      </div>}

      {tab===4 && <div>
        <Card title="Recovery Patterns — H2 2025 Bounce-Back" accent={GREEN}>
          <div style={{fontSize:12,color:MUTED,marginBottom:10}}>Reps with weak H1 2025 (&lt;80%) who improved &gt;20pp in H2. Q1 2026 shows if recovery held.</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 55px 55px 55px 55px",gap:4,padding:"5px 10px",fontSize:10,color:MUTED,textTransform:"uppercase",borderBottom:`1px solid ${BORDER}`}}><div>Rep</div><div style={{textAlign:"right"}}>H1'25</div><div style={{textAlign:"right"}}>H2'25</div><div style={{textAlign:"right"}}>Q1'26</div><div style={{textAlign:"right"}}>Held?</div></div>
          {enriched.filter(d=>d.h1avg!==null&&d.h1avg<.8&&d.h2avg!==null&&(d.h2avg-d.h1avg)>.2).sort((a,b)=>(b.h2avg-b.h1avg)-(a.h2avg-a.h1avg)).slice(0,12).map(r=>{const held=r.q1_26>=r.h2avg*.7;return(
            <div key={r.emp} onClick={()=>setSelectedRep(r.emp)} style={{display:"grid",gridTemplateColumns:"1fr 55px 55px 55px 55px",gap:4,padding:"7px 10px",fontSize:12,cursor:"pointer",borderBottom:`1px solid ${BORDER}22`,borderRadius:4}} onMouseEnter={e=>e.currentTarget.style.background=BORDER+"44"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <div style={{color:WHITE,fontWeight:600}}>{r.name}<span style={{color:MUTED,fontSize:10,marginLeft:6}}>{r.mgr}</span></div>
              <div style={{color:RED,textAlign:"right"}}>{fmt(r.h1avg)}</div><div style={{color:GREEN,textAlign:"right"}}>{fmt(r.h2avg)}</div>
              <div style={{color:r.q1_26>=1?GREEN:r.q1_26>=.7?GOLD:RED,fontWeight:700,textAlign:"right"}}>{fmt(r.q1_26)}</div>
              <div style={{textAlign:"right"}}>{held?<Tag color={GREEN}>YES</Tag>:<Tag color={RED}>NO</Tag>}</div>
            </div>);})}
        </Card>
        <Card title="4Q vs 8Q Momentum — Biggest Shifts" accent={GOLD}>
          <div style={{height:300}}><ResponsiveContainer><BarChart data={[...enriched].filter(d=>d.l8>0).sort((a,b)=>b.momentum-a.momentum).slice(0,8).concat([...enriched].filter(d=>d.l8>0).sort((a,b)=>a.momentum-b.momentum).slice(0,8)).map(d=>({name:d.name.split(" ")[1]||d.name.split(" ")[0],val:fmtN(d.momentum),full:d.name}))}>
            <CartesianGrid strokeDasharray="3 3" stroke={BORDER}/><XAxis dataKey="name" tick={{fontSize:9,fill:MUTED}} angle={-45} textAnchor="end" height={60}/><YAxis tick={{fontSize:10,fill:MUTED}} tickFormatter={v=>v+"pp"}/>
            <Tooltip content={({active,payload})=>active&&payload?.[0]?<div style={{background:CARD,border:`1px solid ${BORDER}`,padding:"8px 12px",borderRadius:6,fontSize:12,color:WHITE}}><div style={{fontWeight:700}}>{payload[0].payload.full}</div><div style={{color:payload[0].value>0?GREEN:RED}}>{payload[0].value>0?"+":""}{payload[0].value}pp</div></div>:null}/>
            <ReferenceLine y={0} stroke={MUTED}/><Bar dataKey="val" radius={[4,4,0,0]}>{[...enriched].filter(d=>d.l8>0).sort((a,b)=>b.momentum-a.momentum).slice(0,8).concat([...enriched].filter(d=>d.l8>0).sort((a,b)=>a.momentum-b.momentum).slice(0,8)).map((d,i)=><Cell key={i} fill={d.momentum>0?GREEN:RED}/>)}</Bar>
          </BarChart></ResponsiveContainer></div>
        </Card>
      </div>}

      {tab===5 && <div>
        {worstMgr && <Card title={`Action Item 1: Immediate Manager Intervention — ${worstMgr.name}`} accent={RED}>
          <div style={{fontSize:13,color:WHITE,lineHeight:1.7}}>{worstMgr.n} reps on {worstMgr.name}'s team averaging <strong style={{color:RED}}>{fmt(worstMgr.q1_avg)}</strong> in Q1 2026. This is a leadership or territory problem, not individual rep failures. <strong>Recommended:</strong> 1:1 with {worstMgr.name.split(" ")[1]} to diagnose root cause. Consider temporary territory redistribution if pipeline is structurally empty.</div>
        </Card>}
        <Card title="Action Item 2: Ramp Acceleration for Underperforming Cohorts" accent={GOLD}>
          <div style={{fontSize:13,color:WHITE,lineHeight:1.7}}>
            {(()=>{const cohorts=["0-1yr","1-3yr","3-5yr","5+yr"].map(c=>{const reps=enriched.filter(d=>d.cohort===c);return{c,avg:reps.reduce((s,d)=>s+d.q1_26,0)/reps.length,n:reps.length,hit:reps.filter(d=>d.q1_26>=1).length/reps.length};}).sort((a,b)=>a.hit-b.hit)[0];return<>The <strong>{cohorts.c}</strong> cohort ({cohorts.n} reps) has only a <strong style={{color:RED}}>{Math.round(cohorts.hit*100)}% hit rate</strong> and {fmt(cohorts.avg)} Q1 average. <strong>Recommended:</strong> Pair underperformers with top producers for deal shadowing. Audit territory coverage and pipeline coaching.</>;})()}
          </div>
        </Card>
        <Card title="Action Item 3: Retain & Recognize Accelerating A-Players" accent={GREEN}>
          <div style={{fontSize:13,color:WHITE,lineHeight:1.7}}>
            Several reps are posting elite numbers well above their trailing averages:{" "}
            {accelerators.map((r,i)=><span key={r.emp}><strong style={{color:GREEN}}>{r.name}</strong> ({fmt(r.q1_26)} Q1, +{fmtN(r.delta)}pp vs 4Q){i<accelerators.length-1?", ":". "}</span>)}
            <strong>Recommended:</strong> Proactive retention conversations. Consider for Presidents Club or stretch assignments.
          </div>
        </Card>
        {weakVetTeams.length>0 && <Card title="Bonus: Quota / Territory Rationalization Signals" accent={BLUE}>
          <div style={{fontSize:13,color:WHITE,lineHeight:1.7}}>
            {weakVetTeams.map((m,i)=><span key={m.name}><strong>{m.name}'s team</strong> ({m.n} reps, {fmt(m.q1_avg)} avg){i<weakVetTeams.length-1?" and ":""}</span>)} show broad underperformance suggesting territory misalignment rather than individual capability gaps.
          </div>
        </Card>}
      </div>}

      {renderRepDetail()}
      <div style={{textAlign:"center",padding:"20px 0 8px",fontSize:10,color:MUTED}}>Click any rep row for detailed quarter-over-quarter trend · Sample Data</div>
    </div>
  );
}
