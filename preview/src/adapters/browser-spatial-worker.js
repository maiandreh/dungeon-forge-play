import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.16.0-dev.3-d93df6cc5945";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
