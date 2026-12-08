 "use client";
import { useMemo, useState } from "react";

type Stop = { name: string; link: string };
export default function Home() {
  const [customer,setCustomer] = useState("");
  const [adults,setAdults] = useState("2");
  const [children,setChildren] = useState("0");
  const [vehicle,setVehicle] = useState("Alphard 7 seat");
  const [cars,setCars] = useState("1");
  const [date,setDate] = useState("");
  const [hours,setHours] = useState("8");
  const [time,setTime] = useState("");
  const [pickup,setPickup] = useState("");
  const [dropoff,setDropoff] = useState("");
  const [stops,setStops] = useState<Stop[]>([{name:"",link:""}]);
  const [note,setNote] = useState("");
  const [saved,setSaved] = useState<string[]>([]);
  const addStop = () => setStops(s => [...s,{name:"",link:""}]);
  const updateStop = (i:number,k:keyof Stop,v:string) => setStops(s=>s.map((x,n)=>n===i?{...x,[k]:v}:x));
  const message = useMemo(() => {
    const route = stops.filter(s=>s.name.trim() || s.link.trim()).map((s,i)=>`${i+1}. ${s.name}${s.link ? `\\n   ${s.link}` : ""}`).join("\\n");
    return `Name: ${customer}\\nPerson: ${adults} ADULT, ${children} KID\\nCar: ${vehicle} ${cars} Car\\n\\nDate: ${date}\\nTime: ${time}\\nDuration: ${hours} hour\\nPick: ${pickup}\\n${route ? `Schedule:\\n${route}\\n` : ""}Drop: ${dropoff}${note ? `\\nNote: ${note}` : ""}`;
  },[customer,adults,children,vehicle,cars,date,hours,time,pickup,dropoff,stops,note]);
  const copy = async () => { await navigator.clipboard.writeText(message); alert("คัดลอกข้อความแล้ว"); };
  const saveLocal = () => {
    const item = JSON.stringify({id:Date.now(),createdAt:new Date().toISOString(),message,customer,date});
    const old = JSON.parse(localStorage.getItem("job-drafts") || "[]");
    localStorage.setItem("job-drafts",JSON.stringify([item,...old]));
    setSaved([customer || "ไม่ระบุชื่อลูกค้า",...saved].slice(0,5));
    alert("บันทึกร่างไว้ในอุปกรณ์นี้แล้ว");
  };
  const Field = ({label,children}:{label:string;children:React.ReactNode}) => <label className="field"><span>{label}</span>{children}</label>;
  return <main className="wrap">
    <header><div><p className="eyebrow">CUSTOMER & JOB</p><h1>ระบบจัดการงานลูกค้า</h1><p className="sub">กรอกข้อมูลครั้งเดียว แล้วสร้างข้อความพร้อมส่งเข้ากลุ่ม</p></div><span className="tag">ต้นแบบ</span></header>
    <div className="layout">
      <section className="panel">
        <h2>ข้อมูลลูกค้าและงาน</h2>
        <Field label="ชื่อลูกค้า"><input value={customer} onChange={e=>setCustomer(e.target.value)} placeholder="เช่น K.PLOY - Jutarat"/></Field>
        <div className="two">
          <Field label="ผู้ใหญ่"><input type="number" min="0" value={adults} onChange={e=>setAdults(e.target.value)}/></Field>
          <Field label="เด็ก"><input type="number" min="0" value={children} onChange={e=>setChildren(e.target.value)}/></Field>
        </div>
        <div className="two">
          <Field label="ประเภทรถ"><select value={vehicle} onChange={e=>setVehicle(e.target.value)}><option>Alphard 7 seat</option><option>Toyota Commuter</option><option>Van</option><option>Sedan</option><option>Other</option></select></Field>
          <Field label="จำนวนรถ"><input type="number" min="1" value={cars} onChange={e=>setCars(e.target.value)}/></Field>
        </div>
        <div className="two">
          <Field label="วันที่"><input type="date" value={date} onChange={e=>setDate(e.target.value)}/></Field>
          <Field label="เวลาเริ่ม"><input type="time" value={time} onChange={e=>setTime(e.target.value)}/></Field>
        </div>
        <Field label="จำนวนชั่วโมง"><input type="number" min="1" value={hours} onChange={e=>setHours(e.target.value)}/></Field>
        <Field label="จุดรับ"><input value={pickup} onChange={e=>setPickup(e.target.value)} placeholder="โรงแรม / สนามบิน / จุดนัดพบ"/></Field>
        <div className="sectionline"><h3>สถานที่ท่องเที่ยว / จุดแวะ</h3><button className="light" onClick={addStop}>+ เพิ่มสถานที่</button></div>
        {stops.map((s,i)=><div className="stop" key={i}><b>{i+1}</b><div><input value={s.name} onChange={e=>updateStop(i,"name",e.target.value)} placeholder="ชื่อสถานที่"/><input value={s.link} onChange={e=>updateStop(i,"link",e.target.value)} placeholder="ลิงก์ Google Maps (ถ้ามี)"/></div><button className="remove" onClick={()=>setStops(x=>x.filter((_,n)=>n!==i))} aria-label="ลบสถานที่">×</button></div>)}
        <Field label="จุดส่ง"><input value={dropoff} onChange={e=>setDropoff(e.target.value)} placeholder="สถานที่ส่ง"/></Field>
        <Field label="หมายเหตุ (ถ้ามี)"><textarea value={note} onChange={e=>setNote(e.target.value)} rows={2}/></Field>
        <div className="actions"><button onClick={copy}>คัดลอกข้อความ</button><button className="secondary" onClick={saveLocal}>บันทึกร่างในเครื่อง</button></div>
        <p className="hint">หมายเหตุ: การบันทึกร่างในเครื่องเป็นเพียงตัวช่วยชั่วคราว ยังไม่ใช่ฐานข้อมูลกลางหลายผู้ใช้</p>
      </section>
      <section className="panel preview"><div className="sectionline"><h2>ตัวอย่างข้อความ</h2><span className="tag green">อัปเดตอัตโนมัติ</span></div><pre>{message}</pre><button className="full" onClick={copy}>คัดลอกข้อความสำหรับส่งกลุ่ม</button></section>
    </div>
    <footer>ต้นแบบหน้ากรอกข้อมูล • พร้อมต่อเชื่อมฐานข้อมูลกลางในขั้นตอนตั้งค่า Supabase</footer>
  </main>;
}