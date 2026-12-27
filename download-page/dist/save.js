"use strict";
const files = {
  aab: [15425628, "11031f3b52e56fb51394312e8ebdee01ea5acdb5978dd583caa305fdfbf60e8f"],
  apk: [16008203, "936f283e53ffa983210f70c7bbab591b1ff27125d87932a04e7955a2e4ab9f06"]
};
async function unpack(data,kind,name) {
  const [size,hash]=files[kind];
  const v=new DataView(data.buffer,data.byteOffset,data.byteLength);
  // The release archives each contain exactly one uncompressed, signed artifact.
  const start=30+v.getUint16(26,true)+v.getUint16(28,true);
  const storedName=new TextDecoder().decode(data.subarray(30,30+v.getUint16(26,true)));
  if(storedName!==name || v.getUint32(0,true)!==0x04034b50 || v.getUint16(8,true)!==0 ||
     v.getUint32(18,true)!==size || data.byteLength<start+size) throw new Error("invalid");
  const bytes=data.subarray(start,start+size);
  const digest=new Uint8Array(await crypto.subtle.digest("SHA-256",bytes));
  if(Array.from(digest,n=>n.toString(16).padStart(2,"0")).join("")!==hash) throw new Error("checksum");
  return new Blob([bytes],{type:"application/octet-stream"});
}
for(const section of document.querySelectorAll("article")){
  const kind=section.dataset.kind, name="LiveMetro-1.4.7."+kind;
  const el=s=>section.querySelector(s), save=el(".save"), zip=el(".actions a");
  const share=el(".share"),again=el(".again"), status=el(".status"), bar=el("progress");
  let ready;
  async function download(){
    status.textContent="파일을 불러오고 있습니다.";
    bar.hidden=false;bar.value=0;
    const r=await fetch(zip.href,{credentials:"same-origin",cache:"no-cache",signal:AbortSignal.timeout(90000)});
    if(!r.ok || r.headers.get("content-type")?.includes("text/html")) throw new Error("login");
    const reader=r.body.getReader(), parts=[];
    let received=0;
    while(true){
      const {done,value}=await reader.read();
      if(done) break;
      parts.push(value);received+=value.byteLength;
      bar.value=Math.min(98,received/files[kind][0]*98);
    }
    status.textContent="서명된 원본과 대조하고 있습니다.";
    const archive=new File(parts,zip.download,{type:"application/zip"});
    const result=await unpack(new Uint8Array(await archive.arrayBuffer()),kind,name);
    bar.value=100;
    again.href=URL.createObjectURL(result); again.download=name; again.hidden=false;
    if(navigator.canShare?.({files:[archive]})){
      share.hidden=false;
      share.onclick=async()=>{
        try{await navigator.share({files:[archive]})}
        catch(e){if(e.name!=="AbortError") status.textContent="공유할 수 없습니다. ZIP 받기를 이용하세요."}
      };
    }
    return result;
  }
  save.disabled=false;
  save.onclick=async()=>{
    save.disabled=true;
    let picker;
    try{
      if(typeof window.showSaveFilePicker==="function" && window.top===window.self){
        try{picker=await window.showSaveFilePicker({suggestedName:name})}
        catch(e){if(e.name==="AbortError") return}
      }
      ready=ready || await download();
      if(picker){
        const out=await picker.createWritable();await out.write(ready);await out.close();
        status.textContent=name+" 저장을 완료했습니다.";
      }else{
        again.click();
        status.textContent="다운로드 폴더에서 "+name+" 파일을 확인하세요. 파일이 없으면 ZIP 받기를 눌러 주세요.";
      }
    }catch(e){
      status.textContent=e.message==="login" ? "접속을 확인할 수 없습니다. 같은 계정으로 Chrome에서 페이지를 다시 열어 주세요." : "파일을 저장하지 못했습니다. ZIP 받기를 눌러 압축을 풀어 주세요.";
    }finally{bar.hidden=true;save.disabled=false}
  };
}
