import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.16.0-dev.3-3b382277deba";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
