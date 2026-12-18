'use strict';
// Meridian Blending Engine. Clips use reviewed onset/end in ms; data maps SHA-256 to original MP3.
class MeridianBlendingEngine {
  constructor({clips,data},volume=.9) {
    this.clips=clips;
    this.data=data;
    this.volume=volume;
    this.buffers=new Map();
  }
  unlock() {
    this.ctx ??= new (window.AudioContext||window.webkitAudioContext)();
    return this.ctx.resume();
  }
  decode(key) {
    const {hash}=this.clips[key];
    if(!this.buffers.has(hash)){
      const bytes=Uint8Array.from(atob(this.data[hash]),x=>x.charCodeAt(0));
      const ready=this.ctx.decodeAudioData(bytes.buffer).catch(error=>{
        this.buffers.delete(hash);
        throw error;
      });
      this.buffers.set(hash,ready);
    }
    return this.buffers.get(hash);
  }
  pause(){this.paused=true;this.ctx?.suspend()}
  resume(){this.paused=false;return this.ctx?.resume()}
  stop(){
    const job=this.job;
    this.job=null;
    this.paused=false;
    if(!job)return;
    cancelAnimationFrame(job.frame);
    job.release?.();
    for(const node of job.nodes){node.stop();node.disconnect()}
    job.current?.finish?.();
  }
  clock(){
    const ctx=this.ctx, stamp=ctx.getOutputTimestamp?.();
    if(ctx.state!=='running')return ctx.currentTime;
    if(stamp?.performanceTime>0 && stamp.contextTime>0)
      return Math.min(ctx.currentTime,stamp.contextTime+(performance.now()-stamp.performanceTime)/1000);
    return ctx.currentTime-(ctx.outputLatency||0)-(ctx.baseLatency||0);
  }
  // Read & Check omits the whole-word step until the child asks for it.
  async play(steps,{done,error}={}){
    this.stop();
    const job=this.job={nodes:[]};
    let timeout;
    try{
      const ready=Promise.all([this.unlock(),...steps.map(s=>this.decode(s.key))]);
      const [, ...buffers]=await Promise.race([ready,new Promise((_,reject)=>{
        timeout=setTimeout(()=>reject(new Error('Audio unavailable')),8000)
      })]);
      if(this.job!==job)return;
      const ctx=this.ctx;
      // Let the first layout and paint finish before committing the audio timeline.
      // Waiting here replaces the old fixed 60 ms audio lead-in, not the gaps.
      if(typeof ctx.startRendering!=='function'){
        await new Promise(resolve=>{
          job.release=resolve;
          const earliest=performance.now()+48;
          const prepare=()=>{
            if(this.job!==job)return resolve();
            if(this.paused||performance.now()<earliest){
              job.frame=requestAnimationFrame(prepare);
              return;
            }
            job.release=null;
            resolve();
          };
          job.frame=requestAnimationFrame(prepare);
        });
        if(this.job!==job)return;
      }
      let end=ctx.currentTime+.012;
      const timeline=steps.map((step,i)=>{
        const meta=this.clips[step.key], buffer=buffers[i];
        const onset=meta.onset/1000, last=Math.min(meta.end/1000,buffer.duration);
        const head=Math.min(meta.headMs===undefined ? .048 : meta.headMs/1000,onset),tail=Math.min(.076,buffer.duration-last);
        const start=end+(i?(step.whole ? .190 : .125):head);
        end=start+last-onset;
        const source=ctx.createBufferSource(), gain=ctx.createGain();
        job.nodes.push(source);
        source.buffer=buffer;
        source.connect(gain).connect(ctx.destination);
        const from=start-head,to=end+tail;
        gain.gain.setValueAtTime(0,from);
        gain.gain.linearRampToValueAtTime(this.volume,from+.001);
        gain.gain.setValueAtTime(this.volume,to-.002);
        gain.gain.linearRampToValueAtTime(0,to);
        source.start(from,onset-head,to-from);
        return {...step,start,end,to};
      });
      // A missed word cue must not leave the card locked after a stalled frame.
      const last=timeline.at(-1);
      const tick=()=>{
        if(this.job!==job)return;
        if(!this.paused){
          const now=this.clock();
          const active=timeline.find(s=>now>=s.start&&now<s.end);
          if(active!==job.current){
            job.current?.finish?.();
            job.current=active;
            if(active)active.started=true;
            active?.startCue?.();
          }
          if(active)active.progress?.((now-active.start)/(active.end-active.start));
          if(now>=last.to){
            if(last.whole&&!last.started){
              last.startCue?.();
              last.finish?.();
            }
            this.stop();done?.();return;
          }
        }
        job.frame=requestAnimationFrame(tick);
      };
      tick();
    }catch(e){
      if(this.job===job){this.stop();error?.(e)}
    }finally{clearTimeout(timeout)}
  }
}

