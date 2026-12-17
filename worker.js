const CDN='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';
importScripts(CDN+'ort.webgpu.min.js');
ort.env.wasm.wasmPaths=CDN;
let session,gpu=false;
async function open(useGpu){
  gpu=useGpu;
  session=await ort.InferenceSession.create('model/realesr-x4.onnx',{executionProviders:[gpu?'webgpu':'wasm']});
}
const run=(data,w,h)=>session.run({x:new ort.Tensor('float32',data,[1,3,h,w])});
onmessage=async({data:{data,w,h}})=>{
  try{
    if(!session){
      try{if(!navigator.gpu)throw 0;await open(true)}catch(e){await open(false)}
    }
    let r;
    try{r=await run(data,w,h)}
    catch(e){if(!gpu)throw e;await open(false);r=await run(data,w,h)}
    const out=r.y.data;
    postMessage({out,gpu},[out.buffer]);
  }catch(e){postMessage({error:String(e)})}
};
