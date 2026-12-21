import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.16.0-dev.1-f8a44fd53452";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
