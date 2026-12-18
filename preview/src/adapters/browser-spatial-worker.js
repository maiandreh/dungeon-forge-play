import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.15.1-dev.1-058ae1f8c3b1";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
