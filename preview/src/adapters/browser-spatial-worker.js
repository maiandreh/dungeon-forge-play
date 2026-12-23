import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.16.0-dev.3-30541f1bed89";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
