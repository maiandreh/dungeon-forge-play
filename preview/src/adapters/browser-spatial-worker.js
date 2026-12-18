import{executeSpatialWorkerTask as a}from"./spatial-worker-task.js?v=0.15.2-dev.1-eaf4e4998046";self.addEventListener("message",e=>a(e.data,s=>self.postMessage(s)));
