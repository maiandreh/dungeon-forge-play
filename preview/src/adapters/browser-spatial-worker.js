import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.15.0-dev.1-7f82c8afdf07";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
