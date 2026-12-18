import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.15.3-dev.1-13a5b5c13b28";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
